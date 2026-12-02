/*
  Salve como server.mjs, ao lado da pasta public/.
  Na pasta public/, coloque pagamentos.html, agendar.html e os demais arquivos
  públicos do projeto, mantendo as pastas css/ e js/. Não coloque o .env ali.

  Requisitos: Node.js 20.6+.
  Instalação (no terminal): npm install express stripe

  Crie um arquivo .env na raiz, fora de public/, e adicione-o ao .gitignore:
    SITE_URL=http://localhost:3000
    STRIPE_SECRET_KEY=<chave secreta do modo de teste da sua conta Stripe>

  Execute: node --env-file=.env server.mjs
  Abra http://localhost:3000/pagamentos.html.

  Este servidor confirma o checkout inicial antes de redirecionar. Ele não
  protege o acesso direto a agendar.html nem mantém o status da assinatura.
  Para isso, integre a conta do usuário, verifique a assinatura no servidor e
  sincronize renovações e cancelamentos com webhooks assinados da Stripe.
*/

import express from "express";
import Stripe from "stripe";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const site = new URL(process.env.SITE_URL ?? "http://localhost:3000");
const secret = process.env.STRIPE_SECRET_KEY;
if (!secret) throw new Error("Configure STRIPE_SECRET_KEY no ambiente do servidor.");
if (site.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(site.hostname)) {
  throw new Error("Use HTTPS fora do ambiente local.");
}
if (!["http:", "https:"].includes(site.protocol)) {
  throw new Error("SITE_URL deve ser um endereço HTTP ou HTTPS.");
}

const stripe = new Stripe(secret);
const app = express();
app.disable("x-powered-by");
app.use(express.urlencoded({ extended: false, limit: "2kb", parameterLimit: 2 }));

// Valores em centavos. Mantenha a vitrine sincronizada com este catálogo.
const plans = new Map([
  ["basic", { name: "Básico", monthly: 2990 }],
  ["medium", { name: "Médio", monthly: 4990 }],
  ["advanced", { name: "Avançado", monthly: 9990 }]
]);

const cookieName = site.protocol === "https:" ? "__Host-safemind_checkout" : "safemind_checkout";
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: site.protocol === "https:",
  path: "/"
};

function returnToPlans(res, state) {
  return res.redirect(303, `/pagamentos.html?pagamento=${state}`);
}

app.post("/pagamentos/checkout", async (req, res) => {
  res.set("Cache-Control", "no-store");
  if (req.get("origin") !== site.origin) return res.sendStatus(403);

  const { plan, cycle } = req.body ?? {};
  const selected = plans.get(plan);
  if (!selected || !["monthly", "annual"].includes(cycle)) {
    return res.status(400).send("Plano ou ciclo inválido.");
  }

  const annual = cycle === "annual";
  const amount = annual ? Math.round(selected.monthly * 12 * 80 / 100) : selected.monthly;
  const returnToken = randomUUID();

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      locale: "pt-BR",
      client_reference_id: returnToken,
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "brl",
          unit_amount: amount,
          recurring: { interval: annual ? "year" : "month" },
          product_data: { name: `SafeMind — Plano ${selected.name}` }
        }
      }],
      success_url: `${site.origin}/pagamentos/retorno?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site.origin}/pagamentos.html?pagamento=cancelado`
    });

    if (!session.url) return returnToPlans(res, "indisponivel");
    res.cookie(cookieName, returnToken, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });
    return res.redirect(303, session.url);
  } catch (error) {
    console.error("Falha ao criar checkout Stripe:", error.code ?? error.type ?? "erro");
    return returnToPlans(res, "indisponivel");
  }
});

app.get("/pagamentos/retorno", async (req, res) => {
  res.set("Cache-Control", "no-store");
  const id = req.query.session_id;
  const token = (req.get("cookie") ?? "")
    .split(";")
    .map(value => value.trim())
    .find(value => value.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1);

  if (typeof id !== "string" || !/^cs_(?:test|live)_[a-zA-Z0-9]+$/.test(id) || !token) {
    return returnToPlans(res, "pendente");
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(id);
    if (
      session.client_reference_id !== token ||
      session.mode !== "subscription" ||
      session.status !== "complete" ||
      session.payment_status !== "paid"
    ) {
      return returnToPlans(res, "pendente");
    }

    res.clearCookie(cookieName, cookieOptions);
    return res.redirect(303, "/agendar.html");
  } catch (error) {
    console.error("Falha ao verificar checkout Stripe:", error.code ?? error.type ?? "erro");
    return returnToPlans(res, "pendente");
  }
});

app.use(express.static(fileURLToPath(new URL("./public/", import.meta.url)), { dotfiles: "deny" }));
const port = Number(process.env.PORT ?? (site.port || 3000));
app.listen(port, () => console.log(`SafeMind: ${site.origin}/pagamentos.html`));
