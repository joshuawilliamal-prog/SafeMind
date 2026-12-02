import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    sendPasswordResetEmail,
    onAuthStateChanged,
    signOut,
    updateProfile,
    multiFactor,
    RecaptchaVerifier,
    PhoneAuthProvider,
    PhoneMultiFactorGenerator,
    getMultiFactorResolver
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import { auth, db } from './firebase-config.js';
import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// ──────────────────────────────────────────────
//  Helpers de UI
// ──────────────────────────────────────────────

/**
 * Exibe um toast flutuante na tela.
 * @param {string} mensagem
 * @param {boolean} ehErro
 */
export function showToast(mensagem, ehErro = false) {
    // Remove toast anterior se existir
    let toast = document.getElementById('fb-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'fb-toast';
        toast.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            padding: 12px 24px; border-radius: 10px; font-family: system-ui, sans-serif;
            font-size: 14px; font-weight: 600; color: #fff; z-index: 9999;
            opacity: 0; transition: opacity 0.3s ease; pointer-events: none;
            max-width: 90vw; text-align: center;
        `;
        document.body.appendChild(toast);
    }
    toast.innerText = mensagem;
    toast.style.backgroundColor = ehErro ? '#e53935' : '#2b1f33';
    toast.style.opacity = '1';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}

/**
 * Define estado de carregamento no botão principal do formulário.
 * @param {boolean} loading
 * @param {string} selectorBtn
 * @param {string} textoOriginal
 */
function setLoading(loading, selectorBtn, textoOriginal) {
    const btn = document.querySelector(selectorBtn);
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? 'Aguarde...' : textoOriginal;
}

// ──────────────────────────────────────────────
//  Mapeamento de erros Firebase → PT-BR
// ──────────────────────────────────────────────
const FIREBASE_ERRORS = {
    'auth/email-already-in-use':        'Este e-mail já está cadastrado.',
    'auth/invalid-email':               'E-mail inválido.',
    'auth/weak-password':               'A senha deve ter pelo menos 6 caracteres.',
    'auth/user-not-found':              'Usuário não encontrado.',
    'auth/wrong-password':              'Senha incorreta.',
    'auth/invalid-credential':          'E-mail ou senha incorretos.',
    'auth/too-many-requests':           'Muitas tentativas. Tente novamente mais tarde.',
    'auth/network-request-failed':      'Falha de conexão. Verifique sua internet.',
    'auth/popup-closed-by-user':        'Login cancelado pelo usuário.',
    'auth/cancelled-popup-request':     'Operação cancelada.',
    'auth/unauthorized-domain':         'Domínio não autorizado no Firebase Console. Adicione seu domínio ou IP em Authentication > Settings > Authorized domains.',
    'auth/operation-not-allowed':       'Login com Google não está ativado no Firebase Console! Vá em Authentication > Sign-in method e ative o Google.',
    'auth/popup-blocked':               'O pop-up de login foi bloqueado pelo navegador. Por favor, permita pop-ups para este site.',
    'auth/internal-error':              'Erro interno do Firebase. Verifique se o Google está ativado no Console.'
    ,'auth/operation-not-allowed':      'Ative o provedor de autenticação no Firebase Console.'
    ,'auth/invalid-phone-number':       'Número de telefone inválido. Informe o código do país, DDD e número.'
    ,'auth/quota-exceeded':             'Limite de SMS do Firebase excedido. Tente novamente mais tarde.'
    ,'auth/captcha-check-failed':       'A verificação reCAPTCHA falhou. Atualize a página e tente novamente.'
    ,'auth/invalid-verification-code':  'Código SMS incorreto. Confira os seis dígitos.'
    ,'auth/code-expired':               'Este código expirou. Solicite um novo SMS.'
};

function getErrorMsg(code, fallbackMessage) {
    if (FIREBASE_ERRORS[code]) return FIREBASE_ERRORS[code];
    if (code) return `Erro Firebase (${code}): ${fallbackMessage || 'Verifique as configurações do projeto.'}`;
    return fallbackMessage || 'Ocorreu um erro inesperado. Tente novamente.';
}
// Verifica se o usuário possui segundo fator cadastrado
function hasEnrolledMFA(user) {
    return multiFactor(user).enrolledFactors.length > 0;
}

// Resolve o desafio MFA durante o login
async function resolveMFALogin(error) {
    if (error.code !== 'auth/multi-factor-auth-required') {
        throw error;
    }

    const resolver = getMultiFactorResolver(auth, error);

    const phoneHint = resolver.hints.find(
        hint => hint.factorId === PhoneMultiFactorGenerator.FACTOR_ID
    );

    if (!phoneHint) {
        throw new Error('Nenhum fator de telefone disponível.');
    }

    let container = document.getElementById('mfa-recaptcha');

    if (!container) {
        container = document.createElement('div');
        container.id = 'mfa-recaptcha';
        document.body.appendChild(container);
    }

    const verifier = new RecaptchaVerifier(auth, 'mfa-recaptcha', {
        size: 'invisible'
    });

    try {
        const provider = new PhoneAuthProvider(auth);

        const verificationId = await provider.verifyPhoneNumber(
            {
                multiFactorHint: phoneHint,
                session: resolver.session
            },
            verifier
        );

        const code = prompt('Digite o código de 6 dígitos enviado por SMS:');

        if (!code || !/^\d{6}$/.test(code.trim())) {
            throw new Error('Código inválido ou não informado.');
        }

        const credential = PhoneAuthProvider.credential(
            verificationId,
            code.trim()
        );

        const assertion = PhoneMultiFactorGenerator.assertion(credential);

        return await resolver.resolveSignIn(assertion);

    } finally {
        try {
            verifier.clear();
        } catch (_) {}
    }
}   

// ──────────────────────────────────────────────
//  Salva dados extras do usuário no Firestore
// ──────────────────────────────────────────────
async function saveUserToFirestore(user, extraData = {}) {
    try {
        const userRef = doc(db, 'users', user.uid);
        const snap    = await getDoc(userRef);

        if (!snap.exists()) {
            await setDoc(userRef, {
                uid:         user.uid,
                name:        user.displayName || extraData.name || '',
                email:       user.email       || '',
                phone:       extraData.phone  || '',
                photoURL:    user.photoURL    || '',
                provider:    extraData.provider || 'email',
                createdAt:   serverTimestamp(),
                lastLoginAt: serverTimestamp()
            });
        } else {
            // Atualiza último login
            await setDoc(userRef, { lastLoginAt: serverTimestamp() }, { merge: true });
        }
    } catch (e) {
        console.warn('Aviso ao sincronizar usuário no Firestore:', e);
    }
}

// ──────────────────────────────────────────────
//  CADASTRO com email + senha
// ──────────────────────────────────────────────
export async function registerWithEmail(name, email, password, phone) {
    setLoading(true, '#register-form .action-btn', 'Create');
    try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);

        // Atualiza o displayName do perfil Firebase
        await updateProfile(cred.user, { displayName: name });

        // O número digitado durante o cadastro é sugerido na tela MFA.
        // A conta só será considerada protegida após confirmar o código SMS.

        // Salva dados no Firestore
        await saveUserToFirestore(cred.user, { name, phone, provider: 'email' });

        // Armazena telefone para a tela de SMS
        localStorage.setItem('userPhone', phone);
        localStorage.setItem('userName',  name);

        showToast('Conta criada com sucesso!');
        setTimeout(() => { window.location.assign('sms.html'); }, 1000);

    } catch (err) {
        showToast(getErrorMsg(err.code), true);
    } finally {
        setLoading(false, '#register-form .action-btn', 'Create');
    }
}

// ──────────────────────────────────────────────
//  LOGIN com email + senha
// ──────────────────────────────────────────────

export async function loginWithEmail(email, password) {
    setLoading(true, '#login-form .action-btn', 'Sign In');

    try {
        const cred = await signInWithEmailAndPassword(auth, email, password);

        const userRef = doc(db, 'users', cred.user.uid);
        const snap = await getDoc(userRef);

        if (snap.exists()) {
            const data = snap.data();

            if (data.phone) {
                localStorage.setItem('userPhone', data.phone);
            }

            if (data.name) {
                localStorage.setItem('userName', data.name);
            }
        }

        if (!hasEnrolledMFA(cred.user)) {
            showToast('Vamos configurar sua segurança.');

            setTimeout(() => {
                window.location.assign('sms.html');
            }, 800);

            return;
        }

        showToast('Login realizado!');

        setTimeout(() => {
            window.location.assign('dashboard.html');
        }, 800);

    } catch (err) {
        try {
            if (err.code === 'auth/multi-factor-auth-required') {
                showToast('Verificação de segurança necessária.');

                const result = await resolveMFALogin(err);

                const userRef = doc(db, 'users', result.user.uid);
                const snap = await getDoc(userRef);

                if (snap.exists()) {
                    const data = snap.data();

                    if (data.phone) {
                        localStorage.setItem('userPhone', data.phone);
                    }

                    if (data.name) {
                        localStorage.setItem('userName', data.name);
                    }
                }

                showToast('Verificação concluída!');

                setTimeout(() => {
                    window.location.assign('dashboard.html');
                }, 800);

                return;
            }

            showToast(getErrorMsg(err.code, err.message), true);

        } catch (mfaError) {
            console.error('Erro ao resolver MFA:', mfaError);
            showToast(mfaError.message || 'Falha na verificação MFA.', true);
        }

    } finally {
        setLoading(false, '#login-form .action-btn', 'Sign In');
    }
}

// ──────────────────────────────────────────────
//  LOGIN / CADASTRO com Google
// ──────────────────────────────────────────────

export async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const googleBtn = document.querySelector('.btn-google');

    const originalText = googleBtn
        ? googleBtn.querySelector('span')?.textContent || 'Continue with Google'
        : '';

    if (googleBtn) {
        googleBtn.style.opacity = '0.7';
        googleBtn.style.pointerEvents = 'none';

        const span = googleBtn.querySelector('span');
        if (span) span.textContent = 'Conectando ao Google...';
    }

    try {
        const cred = await signInWithPopup(auth, provider);

        await saveUserToFirestore(cred.user, { provider: 'google' });

        if (cred.user.displayName) {
            localStorage.setItem('userName', cred.user.displayName);
        }

        if (cred.user.phoneNumber) {
            localStorage.setItem('userPhone', cred.user.phoneNumber);
        }

        if (!hasEnrolledMFA(cred.user)) {
            showToast('Vamos configurar sua segurança.');

            setTimeout(() => {
                window.location.assign('sms.html');
            }, 800);

            return;
        }

        showToast(`Bem-vindo, ${cred.user.displayName || 'usuário'}!`);

        setTimeout(() => {
            window.location.assign('dashboard.html');
        }, 800);

    } catch (err) {
        try {
            if (err.code === 'auth/multi-factor-auth-required') {
                showToast('Verificação de segurança necessária.');

                const result = await resolveMFALogin(err);

                await saveUserToFirestore(result.user, {
                    provider: 'google'
                });

                showToast('Verificação concluída!');

                setTimeout(() => {
                    window.location.assign('dashboard.html');
                }, 800);

                return;
            }

            if (
                err.code !== 'auth/popup-closed-by-user' &&
                err.code !== 'auth/cancelled-popup-request'
            ) {
                showToast(getErrorMsg(err.code, err.message), true);
            }

        } catch (mfaError) {
            console.error('Erro ao resolver MFA:', mfaError);
            showToast(mfaError.message || 'Falha na verificação MFA.', true);
        }

    } finally {
        if (googleBtn) {
            googleBtn.style.opacity = '1';
            googleBtn.style.pointerEvents = 'auto';

            const span = googleBtn.querySelector('span');
            if (span) span.textContent = originalText;
        }
    }
}

// ──────────────────────────────────────────────
//  RECUPERAÇÃO de senha (envio de email)
// ──────────────────────────────────────────────
export async function sendPasswordReset(email) {
    try {
        await sendPasswordResetEmail(auth, email);
        showToast('E-mail de redefinição enviado! Verifique sua caixa de entrada.');
        return true;
    } catch (err) {
        showToast(getErrorMsg(err.code), true);
        return false;
    }
}

// ──────────────────────────────────────────────
//  LOGOUT
// ──────────────────────────────────────────────
export async function logoutUser() {
    try {
        await signOut(auth);
        localStorage.clear();
        window.location.assign('index.html');
    } catch (err) {
        showToast('Erro ao sair. Tente novamente.', true);
    }
}

// ──────────────────────────────────────────────
//  GUARDA DE ROTA – redireciona usuários
//  não autenticados de volta para o login
// ──────────────────────────────────────────────
/**
 * Chame esta função no topo das páginas protegidas (dashboard, perfil, etc.)
 * para garantir que apenas usuários logados tenham acesso.
 */

export function requireAuth() {
    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            window.location.replace('index.html');
            return;
        }

        try {
            // Atualiza nome exibido
            const nameEl = document.getElementById('welcome-name');
            const storedName = localStorage.getItem('userName')
                || user.displayName
                || 'usuário';

            if (nameEl) {
                nameEl.textContent = storedName;
            }

            // Exige que a conta tenha um fator de segurança cadastrado
            const enrolledFactors = multiFactor(user).enrolledFactors;
            const isLocalSmsDemoOrigin = window.location.protocol === 'file:'
                || ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
            const hasLocalSmsDemoVerification = isLocalSmsDemoOrigin
                && localStorage.getItem('safemindLocalSmsDemoUser') === user.uid;

            if (enrolledFactors.length === 0 && !hasLocalSmsDemoVerification) {
                window.location.replace('sms.html');
                return;
            }

        } catch (error) {
            console.error('Erro ao verificar segurança:', error);
            window.location.replace('index.html');
        }
    });
}
