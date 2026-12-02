/**
 * Máscara dinâmica para telefone celular brasileiro: (XX) XXXXX-XXXX
 */
function formatPhoneInput(event) {
    let input = event.target;
    let value = input.value.replace(/\D/g, ''); 
    
    if (value.length > 11) value = value.slice(0, 11); 

    if (value.length > 6) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
        input.value = `(${value}`;
    } else {
        input.value = '';
    }
}

/**
 * Validação da tela de Login
 */
function validateLoginForm(event) {
    event.preventDefault();

    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');

    if (!emailInput || !emailInput.value.trim()) {
        alert('Por favor, informe seu e-mail ou usuário.');
        return false;
    } 
    
    if (!passwordInput || !passwordInput.value.trim()) {
        alert('Por favor, informe sua senha.');
        return false;
    }

    console.log('Login válido! Redirecionando para SMS...');
    
    // Garante a navegação mesmo após o fechamento do alert
    setTimeout(() => {
        window.location.assign('sms.html'); 
    }, 100);
    
    return true;
}

/**
 * Validação da tela de Cadastro
 */
function validateRegisterForm(event) {
    event.preventDefault();

    const nameInput = document.getElementById('reg-name');
    const emailInput = document.getElementById('reg-email');
    const passwordInput = document.getElementById('reg-password');
    const phoneInput = document.getElementById('reg-phone');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameInput || !nameInput.value.trim()) {
        alert('Digite seu nome completo.');
        return false;
    }
        
    if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        alert('Insira um e-mail válido.');
        return false;
    }

    if (!passwordInput || passwordInput.value.length < 6) {
        alert('A senha deve conter pelo menos 6 caracteres.');
        return false;
    }

    if (!phoneInput || !phoneInput.value.trim()) {
        alert('Digite seu número de telefone.');
        return false;
    }

    // Salva o telefone digitado para alimentar a tela de verificação SMS
    localStorage.setItem('userPhone', phoneInput.value.trim());

    console.log('Cadastro válido! Redirecionando para SMS...');

    setTimeout(() => {
        window.location.assign('sms.html'); 
    }, 100);

    return true;
}

// Inicialização dos eventos no DOM
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }

    const registerForm = document.getElementById('register-form');
    const phoneInput = document.getElementById('reg-phone');

    // register.html conecta o submit diretamente ao fluxo Firebase.
    // O validador legado redireciona antes de criar a conta, então não deve
    // interceptar o cadastro nessa tela.

    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneInput);
    }
});
