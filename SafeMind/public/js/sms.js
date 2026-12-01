
import { auth } from "./firebase-config.js";

import {
    RecaptchaVerifier,
    PhoneAuthProvider,
    PhoneMultiFactorGenerator,
    multiFactor,
    onAuthStateChanged,
    reauthenticateWithPopup,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.addEventListener("DOMContentLoaded", async () => {
    const digitInputs = document.querySelectorAll(".sms-digit");
    const resendBtn = document.getElementById("resend-btn");
    const smsForm = document.getElementById("sms-form");
    const submitBtn = document.getElementById("btn-submit-sms");
    const phoneDisplay = document.getElementById("phone-display");
    const toast = document.getElementById("sms-toast");

    const phoneInput = document.getElementById("phone-number");
    const sendPhoneBtn = document.getElementById("send-phone-code");
    const phoneRegisterBox = document.getElementById("phone-register-box");
    const verificationArea = document.getElementById("sms-verification-area");

    let verificationId = null;
    let recaptchaVerifier = null;
    let countdownTimer = null;
    let sending = false;
    let hasReauthenticated = false;
    let phoneNumber = "";

    const INITIAL_SECONDS = 45;

    function showToast(message, isError = false) {
        if (!toast) {
            alert(message);
            return;
        }

        toast.textContent = message;
        toast.style.backgroundColor = isError ? "#e53935" : "#2b1f33";
        toast.classList.add("visivel");

        clearTimeout(toast._timer);

        toast._timer = setTimeout(() => {
            toast.classList.remove("visivel");
        }, 3200);
    }

    // Recupera o telefone salvo
    const savedPhone = localStorage.getItem("userPhone") || "";

    if (phoneInput && savedPhone) {
        phoneInput.value = savedPhone;
    }

    // Aguarda a restauração da sessão Firebase
    const user = await new Promise(resolve => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            unsubscribe();
            resolve(currentUser);
        });
    });

    if (!user) {
        showToast("Sessão não encontrada. Faça login novamente.", true);

        setTimeout(() => {
            window.location.assign("index.html");
        }, 1500);

        return;
    }

    // Reautenticação com Google
    async function reauthenticateGoogle() {
        const provider = new GoogleAuthProvider();

        await reauthenticateWithPopup(user, provider);

        hasReauthenticated = true;
    }

    // Normaliza telefone brasileiro
    function getPhoneNumber() {
        const rawPhone = phoneInput?.value.trim() || "";
        const digits = rawPhone.replace(/\D/g, "");

        if (digits.startsWith("55") &&
            (digits.length === 12 || digits.length === 13)) {
            return "+" + digits;
        }

        if (digits.length === 10 || digits.length === 11) {
            return "+55" + digits;
        }

        return "";
    }

    // Configuração do reCAPTCHA
    function createRecaptcha() {
        if (recaptchaVerifier) {
            try {
                recaptchaVerifier.clear();
            } catch (_) {}
        }

        recaptchaVerifier = new RecaptchaVerifier(
            auth,
            "recaptcha-container",
            {
                size: "invisible",
                callback: () => {},
                "expired-callback": () => {
                    showToast("A verificação expirou. Tente novamente.", true);
                }
            }
        );

        return recaptchaVerifier;
    }

    // Contagem para reenvio
    function startCountdown(seconds = INITIAL_SECONDS) {
        if (!resendBtn) return;

        clearInterval(countdownTimer);

        let remaining = seconds;
        resendBtn.disabled = true;

        function updateText() {
            resendBtn.textContent = `Resend code (${remaining}s)`;
        }

        updateText();

        countdownTimer = setInterval(() => {
            remaining--;

            if (remaining > 0) {
                updateText();
            } else {
                clearInterval(countdownTimer);
                resendBtn.disabled = false;
                resendBtn.textContent = "Resend code";
            }
        }, 1000);
    }

    // Envia o SMS
    async function sendSMS(isFirstSend = false) {
        if (sending) return;

        sending = true;

        try {
            if (!user) {
                throw new Error("Usuário não autenticado.");
            }

            if (isFirstSend) {
                phoneNumber = getPhoneNumber();

                if (!phoneNumber) {
                    showToast("Digite um telefone válido.", true);
                    return;
                }

                localStorage.setItem("userPhone", phoneNumber);
            }

            if (!phoneNumber) {
                phoneNumber = getPhoneNumber();
            }

            if (!phoneNumber) {
                showToast("Digite um telefone válido.", true);
                return;
            }

            // Reautentica somente no primeiro envio
            if (!hasReauthenticated) {
                showToast("Confirmando sua conta Google...");
                await reauthenticateGoogle();
            }

            showToast("Enviando código SMS...");

            const session = await multiFactor(user).getSession();
            const phoneProvider = new PhoneAuthProvider(auth);
            const verifier = createRecaptcha();

            verificationId = await phoneProvider.verifyPhoneNumber(
                {
                    phoneNumber,
                    session
                },
                verifier
            );

            if (phoneDisplay) {
                phoneDisplay.textContent =
                    "•••• ••• " + phoneNumber.slice(-4);
            }

            if (phoneRegisterBox) {
                phoneRegisterBox.style.display = "none";
            }

            if (verificationArea) {
                verificationArea.style.display = "block";
            }

            showToast("Código enviado com sucesso!");
            startCountdown();

        } catch (error) {
            console.error("Erro no envio SMS MFA:", error);

            const messages = {
                "auth/invalid-phone-number": "Número de telefone inválido.",
                "auth/too-many-requests": "Muitas tentativas. Aguarde.",
                "auth/quota-exceeded": "Limite de SMS excedido.",
                "auth/unauthorized-domain": "Domínio não autorizado no Firebase.",
                "auth/operation-not-allowed": "MFA por SMS não está habilitado.",
                "auth/invalid-session": "Sessão inválida. Faça login novamente.",
                "auth/requires-recent-login": "Confirme novamente sua identidade.",
                "auth/popup-closed-by-user": "A janela de autenticação foi fechada."
            };

            showToast(
                messages[error.code] || error.message || "Falha ao enviar SMS.",
                true
            );

        } finally {
            sending = false;
        }
    }

    // Botão de envio inicial
    if (sendPhoneBtn) {
        sendPhoneBtn.addEventListener("click", () => {
            sendSMS(true);
        });
    }

    // Reenvio
    if (resendBtn) {
        resendBtn.addEventListener("click", event => {
            event.preventDefault();

            if (resendBtn.disabled) return;

            digitInputs.forEach(input => input.value = "");

            if (digitInputs[0]) {
                digitInputs[0].focus();
            }

            sendSMS(false);
        });
    }

    // Navegação dos 6 dígitos
    digitInputs.forEach((input, index) => {
        input.addEventListener("input", event => {
            const value = event.target.value.replace(/\D/g, "");
            event.target.value = value.slice(0, 1);

            if (event.target.value && index < digitInputs.length - 1) {
                digitInputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", event => {
            if (event.key === "Backspace" && !input.value && index > 0) {
                digitInputs[index - 1].focus();
            }

            if (event.key === "ArrowLeft" && index > 0) {
                digitInputs[index - 1].focus();
            }

            if (event.key === "ArrowRight" &&
                index < digitInputs.length - 1) {
                digitInputs[index + 1].focus();
            }
        });

        input.addEventListener("paste", event => {
            event.preventDefault();

            const pasted = event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, digitInputs.length);

            pasted.split("").forEach((digit, i) => {
                if (digitInputs[i]) {
                    digitInputs[i].value = digit;
                }
            });

            const focusIndex = Math.min(
                pasted.length,
                digitInputs.length - 1
            );

            digitInputs[focusIndex].focus();
        });
    });

    // Confirmação do OTP
    if (smsForm) {
        smsForm.addEventListener("submit", async event => {
            event.preventDefault();

            const code = Array.from(digitInputs)
                .map(input => input.value.trim())
                .join("");

            if (code.length !== 6) {
                showToast("Digite os 6 dígitos do código.", true);
                return;
            }

            if (!verificationId) {
                showToast("Solicite um código antes de continuar.", true);
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = "Verificando...";

            try {
                const credential = PhoneAuthProvider.credential(
                    verificationId,
                    code
                );

                const assertion =
                    PhoneMultiFactorGenerator.assertion(credential);

                await multiFactor(user).enroll(assertion, "Telefone");

                showToast("Telefone vinculado com sucesso!");

                setTimeout(() => {
                    window.location.assign("dashboard.html");
                }, 1000);

            } catch (error) {
                console.error("Erro na validação MFA:", error);

                const messages = {
                    "auth/invalid-verification-code": "Código incorreto. Confira o SMS.",
                    "auth/code-expired": "Código expirado. Solicite outro.",
                    "auth/maximum-second-factor-count": "Limite de fatores de segurança atingido.",
                    "auth/phone-number-already-in-use": "Este telefone já está vinculado a outra conta.",
                    "auth/requires-recent-login": "Sua sessão expirou. Entre novamente."
                };

                showToast(
                    messages[error.code] || "Não foi possível verificar o código.",
                    true
                );

            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = "Submit";
            }
        });
    }
});
