// --- Funções Auxiliares Globalmente Acessíveis ---

/**
 * Alterna a visibilidade de campos de senha (mostrar/ocultar)
 */
function togglePasswordVisibility(event) {
    event.preventDefault();

    const clickedButton = event.currentTarget;
    const inputGroup = clickedButton.closest('.input-group');
    const passwordInput = inputGroup ? inputGroup.querySelector('input') : null;
    const eyeIcon = clickedButton.querySelector('svg, img');

    if (!passwordInput) return;

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        if (eyeIcon) eyeIcon.style.opacity = '0.4';
    } else {
        passwordInput.type = 'password';
        if (eyeIcon) eyeIcon.style.opacity = '0.9';
    }
}

/**
 * Autenticação Social
 */
function handleSocialAuth(provider) {
    console.log(`Iniciando autenticação via ${provider}`);
    if (provider === 'google') {
        // Manipulado diretamente via Firebase Auth no script modular
    }
}

/**
 * Navegação genérica de páginas
 */
function navigateTo(page) {
    window.location.href = page;
}

// --- Inicialização dos Componentes após Carregamento do DOM ---

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Botões de visibilidade de senha
    const togglePasswordButtons = document.querySelectorAll('.btn-toggle-password');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', togglePasswordVisibility);
    });



    // 3. Formatação dinâmica do número de telefone na tela de SMS
    const smsInfoParagraph = document.querySelector('.sms-info-card p');
    if (smsInfoParagraph) {
        const savedPhone = localStorage.getItem('userPhone');
        if (savedPhone) {
            const cleanPhone = savedPhone.replace(/\D/g, '');
            const suffix = cleanPhone.slice(-4);
            smsInfoParagraph.innerHTML = `For your security, we texted a 5-digit verification code to the mobile number ending in •••• ••• <strong>${suffix}</strong>.`;
        } else {
            smsInfoParagraph.innerHTML = `For your security, we texted a 5-digit verification code to your registered mobile number.`;
        }
    }

    // 4. Auto-foco sequencial e Backspace nos campos de código SMS
    const fields = document.querySelectorAll('.code-field');
    fields.forEach((field, index) => {
        field.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < fields.length - 1) {
                fields[index + 1].focus();
            }
        });

        field.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && field.value === '' && index > 0) {
                fields[index - 1].focus();
            }
        });
    });

});