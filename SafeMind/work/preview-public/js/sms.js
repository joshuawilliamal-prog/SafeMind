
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
    const realCodeInstruction = document.getElementById("sms-real-code-instruction");
    const demoCodeInstruction = document.getElementById("sms-demo-code-instruction");
    const toast = document.getElementById("sms-toast");

    const phoneInput = document.getElementById("phone-number");
    const phoneDddInput = document.getElementById("phone-ddd");
    const phoneCountrySelect = document.getElementById("phone-country");
    const phoneAreaLabel = document.getElementById("phone-area-label");
    const phoneError = document.getElementById("phone-error");
    const sendPhoneBtn = document.getElementById("send-phone-code");
    const phoneRegisterBox = document.getElementById("phone-register-box");
    const verificationArea = document.getElementById("sms-verification-area");
    const codeStep = document.getElementById("sms-code-step");
    const successState = document.getElementById("sms-success-state");
    const successAnimation = document.getElementById("sms-success-animation");
    const successTitle = document.getElementById("sms-success-title");
    const successMessage = document.getElementById("sms-success-message");
    const localSmsNote = document.getElementById("local-sms-note");

    let verificationId = null;
    let recaptchaVerifier = null;
    let countdownTimer = null;
    let sending = false;
    let hasReauthenticated = false;
    let phoneNumber = "";
    let currentUser = null;

    const INITIAL_SECONDS = 45;
    const LOCAL_SMS_TEST_CODE = "123456";
    const isLocalSmsDemo = window.location.protocol === "file:"
        || ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
    const PHONE_REGIONS = {
        BR: {
            callingCode: "55",
            areaLabel: "DDD",
            areaMinDigits: 2,
            areaMaxDigits: 2,
            localMinDigits: 8,
            localMaxDigits: 9,
            areaPlaceholder: "11",
            localPlaceholder: "99999-9999",
            validationMessage: "No Brasil, informe o DDD com 2 dígitos e o número com 8 ou 9 dígitos."
        },
        US: {
            callingCode: "1",
            areaLabel: "Código de área",
            areaMinDigits: 3,
            areaMaxDigits: 3,
            localMinDigits: 7,
            localMaxDigits: 7,
            areaPlaceholder: "212",
            localPlaceholder: "555-0123",
            validationMessage: "Nos EUA, informe o código de área com 3 dígitos e o número local com 7 dígitos."
        },
        IT: {
            callingCode: "39",
            areaLabel: "Prefixo",
            areaMinDigits: 2,
            areaMaxDigits: 4,
            localMinDigits: 6,
            localMaxDigits: 10,
            areaPlaceholder: "06",
            localPlaceholder: "12345678",
            validationMessage: "Na Itália, informe o prefixo com 2 a 4 dígitos e o número local com 6 a 10 dígitos."
        }
    };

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

    if (isLocalSmsDemo && localSmsNote) {
        localSmsNote.hidden = false;
    }

    if (isLocalSmsDemo) {
        if (sendPhoneBtn) {
            sendPhoneBtn.textContent = "Usar código de teste";
        }

        if (realCodeInstruction) {
            realCodeInstruction.hidden = true;
        }

        if (demoCodeInstruction) {
            demoCodeInstruction.hidden = false;
        }
    }

    function showVerificationCodeStep() {
        if (phoneDisplay) {
            phoneDisplay.textContent = `•••• •••• ${phoneNumber.slice(-4)}`;
        }

        if (phoneRegisterBox) {
            phoneRegisterBox.hidden = true;
        }

        if (verificationArea) {
            verificationArea.hidden = false;
        }

        digitInputs[0]?.focus();
    }

    function showVerificationSuccess() {
        if (isLocalSmsDemo) {
            localStorage.setItem("safemindLocalSmsDemoUser", currentUser.uid);
        }

        if (codeStep) {
            codeStep.hidden = true;
        }

        if (successTitle && isLocalSmsDemo) {
            successTitle.textContent = "Código de teste aceito";
        }

        if (successMessage && isLocalSmsDemo) {
            successMessage.textContent = "Simulação concluída. A MFA não foi ativada na sua conta.";
        }

        if (successState) {
            successState.hidden = false;
        }

        if (successAnimation) {
            import("./sms-success.js")
                .then(({ mountSuccessAnimation }) => {
                    mountSuccessAnimation(successAnimation);
                })
                .catch(animationError => {
                    console.error("Não foi possível carregar a animação de sucesso:", animationError);
                });
        }

        setTimeout(() => {
            window.location.assign("dashboard.html");
        }, 2400);
    }

    // Aguarda a restauração da sessão Firebase
    const user = await new Promise(resolve => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            unsubscribe();
            resolve(currentUser);
        });
    });

    currentUser = user;

    if (!user) {
        showToast("Sessão não encontrada. Faça login novamente.", true);

        setTimeout(() => {
            window.location.assign("index.html");
        }, 1500);

        return;
    }

    // Só pede reautenticação se o Firebase indicar que a sessão expirou.
    async function reauthenticateGoogle() {
        const googleProvider = user.providerData.find(item => item.providerId === "google.com");
        if (googleProvider) {
            await reauthenticateWithPopup(user, new GoogleAuthProvider());
        } else {
            const password = window.prompt("Confirme sua senha para proteger sua conta:");
            if (!password) throw new Error("A confirmação da senha foi cancelada.");
            const { EmailAuthProvider, reauthenticateWithCredential } = await import("https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js");
            await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email || "", password));
        }

        hasReauthenticated = true;
    }

    function formatLocalNumber(value, regionKey = phoneCountrySelect?.value || "BR") {
        const region = PHONE_REGIONS[regionKey] || PHONE_REGIONS.BR;
        const digits = value.replace(/\D/g, "").slice(0, region.localMaxDigits);

        if (regionKey === "US" && digits.length > 3) {
            return `${digits.slice(0, 3)}-${digits.slice(3)}`;
        }

        if (regionKey === "BR" && digits.length === 9) {
            return `${digits.slice(0, 5)}-${digits.slice(5)}`;
        }

        if (regionKey === "BR" && digits.length >= 5 && digits.length < 9) {
            return `${digits.slice(0, 4)}-${digits.slice(4)}`;
        }

        return digits;
    }

    function clearPhoneError() {
        if (phoneError) {
            phoneError.hidden = true;
            phoneError.textContent = "";
        }

        phoneDddInput?.removeAttribute("aria-invalid");
        phoneInput?.removeAttribute("aria-invalid");
    }

    function showPhoneError(message) {
        if (phoneError) {
            phoneError.textContent = message;
            phoneError.hidden = false;
        }

        phoneDddInput?.setAttribute("aria-invalid", "true");
        phoneInput?.setAttribute("aria-invalid", "true");
    }

    function getPhoneNumber() {
        const region = PHONE_REGIONS[phoneCountrySelect?.value];
        const ddd = phoneDddInput?.value.replace(/\D/g, "") || "";
        const localNumber = phoneInput?.value.replace(/\D/g, "") || "";

        if (!region
            || ddd.length < region.areaMinDigits
            || ddd.length > region.areaMaxDigits
            || localNumber.length < region.localMinDigits
            || localNumber.length > region.localMaxDigits
            || region.callingCode.length + ddd.length + localNumber.length > 15) {
            return "";
        }

        return `+${region.callingCode}${ddd}${localNumber}`;
    }

    function getPhoneErrorMessage() {
        const region = PHONE_REGIONS[phoneCountrySelect?.value] || PHONE_REGIONS.BR;
        return `${region.validationMessage} O telefone completo pode ter no máximo 15 dígitos.`;
    }

    function focusInvalidPhoneField() {
        const region = PHONE_REGIONS[phoneCountrySelect?.value] || PHONE_REGIONS.BR;
        const areaLength = phoneDddInput?.value.replace(/\D/g, "").length || 0;

        if (areaLength < region.areaMinDigits || areaLength > region.areaMaxDigits) {
            phoneDddInput?.focus();
        } else {
            phoneInput?.focus();
        }
    }

    function updatePhoneRegion() {
        const region = PHONE_REGIONS[phoneCountrySelect?.value] || PHONE_REGIONS.BR;

        if (!phoneCountrySelect || !phoneDddInput || !phoneInput) {
            return;
        }

        phoneAreaLabel.textContent = region.areaLabel;
        phoneDddInput.maxLength = region.areaMaxDigits;
        phoneDddInput.placeholder = region.areaPlaceholder;
        phoneDddInput.pattern = region.areaMinDigits === region.areaMaxDigits
            ? `[0-9]{${region.areaMinDigits}}`
            : `[0-9]{${region.areaMinDigits},${region.areaMaxDigits}}`;
        phoneDddInput.value = phoneDddInput.value
            .replace(/\D/g, "")
            .slice(0, region.areaMaxDigits);

        phoneInput.maxLength = region.localMaxDigits
            + (regionKeyHasMask(phoneCountrySelect.value) ? 1 : 0);
        phoneInput.placeholder = region.localPlaceholder;
        phoneInput.value = formatLocalNumber(phoneInput.value, phoneCountrySelect.value);
    }

    function regionKeyHasMask(regionKey) {
        return regionKey === "BR" || regionKey === "US";
    }

    function prefillSavedPhone(value) {
        let digits = value.replace(/\D/g, "");
        const explicitCountryCode = value.trim().startsWith("+");
        const savedRegion = localStorage.getItem("userPhoneRegion");
        let regionKey = "BR";

        if (explicitCountryCode) {
            const matchingRegion = Object.entries(PHONE_REGIONS)
                .sort(([, first], [, second]) => second.callingCode.length - first.callingCode.length)
                .find(([, region]) => digits.startsWith(region.callingCode));

            if (matchingRegion) {
                regionKey = matchingRegion[0];
            } else if (savedRegion && PHONE_REGIONS[savedRegion]) {
                regionKey = savedRegion;
            }
        } else if (savedRegion && PHONE_REGIONS[savedRegion]) {
            regionKey = savedRegion;
        }

        phoneCountrySelect.value = regionKey;
        updatePhoneRegion();

        const region = PHONE_REGIONS[regionKey];
        if (explicitCountryCode && digits.startsWith(region.callingCode)) {
            digits = digits.slice(region.callingCode.length);
        } else if (digits.startsWith("55") && [12, 13].includes(digits.length)) {
            digits = digits.slice(2);
            regionKey = "BR";
            phoneCountrySelect.value = regionKey;
            updatePhoneRegion();
        }

        const savedAreaCode = localStorage.getItem("userPhoneRegion") === regionKey
            ? localStorage.getItem("userPhoneArea") || ""
            : "";
        const areaLength = savedAreaCode
            && digits.startsWith(savedAreaCode)
            ? savedAreaCode.length
            : PHONE_REGIONS[regionKey].areaMinDigits;

        if (digits.length < areaLength) {
            return;
        }

        phoneDddInput.value = digits.slice(0, areaLength);
        phoneInput.value = formatLocalNumber(digits.slice(areaLength), regionKey);
    }

    const savedPhone = localStorage.getItem("userPhone") || "";
    updatePhoneRegion();
    if (savedPhone && phoneInput && phoneDddInput && phoneCountrySelect) {
        prefillSavedPhone(savedPhone);
    }

    phoneDddInput?.addEventListener("input", () => {
        const region = PHONE_REGIONS[phoneCountrySelect.value];
        phoneDddInput.value = phoneDddInput.value
            .replace(/\D/g, "")
            .slice(0, region.areaMaxDigits);
        clearPhoneError();

        if (region.areaMinDigits === region.areaMaxDigits
            && phoneDddInput.value.length === region.areaMaxDigits) {
            phoneInput?.focus();
        }
    });

    phoneInput?.addEventListener("input", () => {
        phoneInput.value = formatLocalNumber(phoneInput.value, phoneCountrySelect.value);
        clearPhoneError();
    });

    phoneCountrySelect?.addEventListener("change", () => {
        updatePhoneRegion();
        clearPhoneError();
    });

    // Configuração do reCAPTCHA
    function resetRecaptcha() {
        if (recaptchaVerifier) {
            try {
                recaptchaVerifier.clear();
            } catch (error) {
                console.warn("Não foi possível limpar o reCAPTCHA anterior:", error);
            }
            recaptchaVerifier = null;
        }

        // A API do Google conserva o estado do widget no elemento original.
        // Trocar o nó evita reutilizar um host que já recebeu um render.
        const container = document.getElementById("recaptcha-container");
        if (container?.parentNode) {
            const freshContainer = container.cloneNode(false);
            container.replaceWith(freshContainer);
        }
    }

    function createRecaptcha() {
        // Uma instância só pode renderizar um widget. O reenvio substitui o
        // host antes de chegar aqui, para que o Google não detecte um render
        // duplicado no mesmo elemento.
        if (recaptchaVerifier) return recaptchaVerifier;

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
            resendBtn.textContent = `Reenviar código (${remaining}s)`;
        }

        updateText();

        countdownTimer = setInterval(() => {
            remaining--;

            if (remaining > 0) {
                updateText();
            } else {
                clearInterval(countdownTimer);
                resendBtn.disabled = false;
                resendBtn.textContent = "Reenviar código";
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
                    showPhoneError(getPhoneErrorMessage());
                    focusInvalidPhoneField();
                    return;
                }

                localStorage.setItem("userPhone", phoneNumber);
                localStorage.setItem("userPhoneRegion", phoneCountrySelect.value);
                localStorage.setItem("userPhoneArea", phoneDddInput.value.replace(/\D/g, ""));
            }

            if (!phoneNumber) {
                phoneNumber = getPhoneNumber();
            }

            if (!phoneNumber) {
                showPhoneError(getPhoneErrorMessage());
                focusInvalidPhoneField();
                return;
            }

            if (isLocalSmsDemo) {
                verificationId = "local-sms-demo";
                showVerificationCodeStep();
                showToast(`Modo de teste local. Use o código ${LOCAL_SMS_TEST_CODE}.`);
                startCountdown();
                return;
            }

            showToast("Enviando código SMS...");

            if (!isFirstSend) resetRecaptcha();

            const phoneProvider = new PhoneAuthProvider(auth);
            const verifier = createRecaptcha();
            try {
                const session = await multiFactor(user).getSession();
                verificationId = await phoneProvider.verifyPhoneNumber(
                    { phoneNumber, session }, verifier
                );
            } catch (error) {
                if (error.code !== "auth/requires-recent-login" || hasReauthenticated) throw error;
                showToast("Confirmando sua identidade...");
                await reauthenticateGoogle();
                const session = await multiFactor(currentUser).getSession();
                resetRecaptcha();
                verificationId = await phoneProvider.verifyPhoneNumber(
                    { phoneNumber, session }, createRecaptcha()
                );
            }

            showVerificationCodeStep();
            showToast("Código enviado com sucesso!");
            startCountdown();

        } catch (error) {
            console.error("Erro no envio SMS MFA:", error);

            const messages = {
                "auth/invalid-phone-number": "Número de telefone inválido.",
                "auth/too-many-requests": "Muitas tentativas. Aguarde.",
                "auth/quota-exceeded": "Limite de SMS excedido.",
                "auth/billing-not-enabled": "O Firebase está sem faturamento habilitado. Para enviar SMS reais, o responsável pelo projeto precisa vincular uma conta de faturamento e ativar o plano Blaze.",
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
            if (value.length > 1) {
                value.slice(0, digitInputs.length).split("").forEach((digit, digitIndex) => {
                    if (digitInputs[digitIndex]) {
                        digitInputs[digitIndex].value = digit;
                    }
                });
                digitInputs[Math.min(value.length, digitInputs.length) - 1]?.focus();
                return;
            }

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

            if (isLocalSmsDemo && code !== LOCAL_SMS_TEST_CODE) {
                showToast(`Código de teste incorreto. Use ${LOCAL_SMS_TEST_CODE}.`, true);
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = "Verificando...";

            try {
                if (!isLocalSmsDemo) {
                    const credential = PhoneAuthProvider.credential(
                        verificationId,
                        code
                    );

                    const assertion =
                        PhoneMultiFactorGenerator.assertion(credential);

                    await multiFactor(currentUser).enroll(assertion, "Telefone");
                    await currentUser.reload();
                }

                showVerificationSuccess();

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
                submitBtn.textContent = "Verificar código";
            }
        });
    }
});
