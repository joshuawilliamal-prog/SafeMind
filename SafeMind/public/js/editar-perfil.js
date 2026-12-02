import { onAuthStateChanged, updateProfile } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js';
import { doc, getDoc, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js';
import { auth, db } from './firebase-config.js';
import { requireAuth, showToast } from './auth-firebase.js';

requireAuth();

const form = document.getElementById('edit-profile-form');
const nameField = document.getElementById('edit-name');
const emailField = document.getElementById('edit-email');
const ageField = document.getElementById('edit-age');
const genderField = document.getElementById('edit-gender');
const saveButton = document.getElementById('profile-save-button');
const status = document.getElementById('profile-save-status');
let currentUser = null;

onAuthStateChanged(auth, async user => {
    currentUser = user;
    if (!user) return;

    nameField.value = user.displayName || user.email?.split('@')[0] || '';
    emailField.value = user.email || '';

    try {
        const snapshot = await getDoc(doc(db, 'users', user.uid));
        const profile = snapshot.exists() ? snapshot.data() : {};
        const legacy = JSON.parse(localStorage.getItem('userProfile') || '{}');
        nameField.value = profile.name || user.displayName || legacy.nome || user.email?.split('@')[0] || '';
        ageField.value = profile.age ?? legacy.idade ?? '';
        genderField.value = profile.gender || legacy.sexo || '';
    } catch (error) {
        console.warn('Não foi possível carregar os dados salvos do perfil:', error);
        status.textContent = 'Alguns dados não puderam ser carregados. Confira antes de salvar.';
    }
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!currentUser) {
        status.textContent = 'Entre na sua conta para alterar o perfil.';
        return;
    }

    const name = nameField.value.trim();
    const age = ageField.value === '' ? null : Number(ageField.value);
    const gender = genderField.value;
    if (name.length < 2) {
        status.textContent = 'Informe um nome com pelo menos 2 caracteres.';
        nameField.focus();
        return;
    }
    if (age !== null && (!Number.isInteger(age) || age < 1 || age > 120)) {
        status.textContent = 'Informe uma idade entre 1 e 120 anos.';
        ageField.focus();
        return;
    }

    saveButton.disabled = true;
    saveButton.textContent = 'Salvando...';
    status.textContent = '';
    try {
        await setDoc(doc(db, 'users', currentUser.uid), {
            name,
            age,
            gender,
            updatedAt: serverTimestamp()
        }, { merge: true });
        await updateProfile(currentUser, { displayName: name });

        localStorage.setItem('userName', name);
        localStorage.removeItem('userProfile');
        status.textContent = 'Alterações salvas na sua conta.';
        showToast('Perfil atualizado.');
        window.setTimeout(() => window.location.assign('perfil.html'), 700);
    } catch (error) {
        console.error('Não foi possível salvar as alterações do perfil:', error);
        if (error.code === 'permission-denied') {
            status.textContent = 'O Firebase bloqueou esta alteração. Verifique as regras de acesso do seu perfil.';
            showToast('Sem permissão para atualizar este perfil no Firebase.', true);
        } else {
            status.textContent = 'Não foi possível salvar. Verifique sua conexão e tente novamente.';
            showToast('Falha ao salvar o perfil. Tente novamente.', true);
        }
    } finally {
        saveButton.disabled = false;
        saveButton.textContent = 'Salvar alterações';
    }
});
