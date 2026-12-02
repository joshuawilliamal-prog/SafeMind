import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js';
import { doc, getDoc, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js';
import { auth, db } from './firebase-config.js';
import { logoutUser, requireAuth, showToast } from './auth-firebase.js';

requireAuth();

const nameElement = document.getElementById('profile-display-name');
const emailElement = document.getElementById('profile-display-role');
const avatarImage = document.getElementById('user-avatar-img');
const avatarFallback = document.getElementById('user-avatar-fallback');
const avatarButton = document.getElementById('avatar-edit-button');
const avatarInput = document.getElementById('avatar-file-input');
const logoutButton = document.getElementById('btn-profile-logout');

function renderAvatar(source, name = 'Usuário') {
    avatarFallback.textContent = name.trim().charAt(0).toUpperCase() || 'U';
    if (!source) {
        avatarImage.removeAttribute('src');
        avatarImage.hidden = true;
        avatarFallback.hidden = false;
        return;
    }

    avatarImage.onload = () => {
        avatarImage.hidden = false;
        avatarFallback.hidden = true;
    };
    avatarImage.onerror = () => {
        avatarImage.hidden = true;
        avatarFallback.hidden = false;
    };
    avatarImage.src = source;
}

function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Não foi possível preparar a foto.'));
        reader.readAsDataURL(blob);
    });
}

async function compressAvatar(file) {
    const bitmap = await createImageBitmap(file);
    try {
        const side = 320;
        const canvas = document.createElement('canvas');
        canvas.width = side;
        canvas.height = side;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Não foi possível processar esta imagem.');

        const cropSide = Math.min(bitmap.width, bitmap.height);
        const cropX = (bitmap.width - cropSide) / 2;
        const cropY = (bitmap.height - cropSide) / 2;
        context.drawImage(bitmap, cropX, cropY, cropSide, cropSide, 0, 0, side, side);

        for (const quality of [0.82, 0.72, 0.62, 0.52]) {
            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', quality));
            if (blob && blob.size <= 200 * 1024) return await blobToDataUrl(blob);
        }
        throw new Error('Esta foto ficou muito grande após a compressão. Escolha outra imagem.');
    } finally {
        bitmap.close?.();
    }
}

onAuthStateChanged(auth, async user => {
    if (!user) return;

    let profile = {};
    try {
        const snapshot = await getDoc(doc(db, 'users', user.uid));
        if (snapshot.exists()) profile = snapshot.data();
    } catch (error) {
        console.warn('Não foi possível carregar os dados do perfil:', error);
    }

    const name = profile.name || user.displayName || user.email?.split('@')[0] || 'Usuário';
    nameElement.textContent = name;
    emailElement.textContent = user.email || 'Membro SafeMind';
    renderAvatar(profile.photoData || profile.photoURL || user.photoURL, name);
});

avatarButton.addEventListener('click', () => {
    avatarInput.value = '';
    avatarInput.click();
});

avatarInput.addEventListener('change', async () => {
    const file = avatarInput.files?.[0];
    const user = auth.currentUser;
    if (!file || !user) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        showToast('Escolha uma imagem JPG, PNG ou WebP.', true);
        avatarInput.value = '';
        return;
    }
    if (file.size > 10 * 1024 * 1024) {
        showToast('A imagem deve ter até 10 MB.', true);
        avatarInput.value = '';
        return;
    }

    avatarButton.disabled = true;
    avatarButton.setAttribute('aria-label', 'Salvando foto de perfil');
    try {
        const photoData = await compressAvatar(file);
        await setDoc(doc(db, 'users', user.uid), {
            photoData,
            updatedAt: serverTimestamp()
        }, { merge: true });
        renderAvatar(photoData, nameElement.textContent || 'Usuário');
        showToast('Foto de perfil atualizada.');
    } catch (error) {
        console.error('Não foi possível atualizar a foto de perfil:', error);
        showToast(error.code === 'permission-denied'
            ? 'Sem permissão para atualizar a foto no Firebase.'
            : (error.message || 'Não foi possível salvar a foto. Tente novamente.'), true);
    } finally {
        avatarButton.disabled = false;
        avatarButton.setAttribute('aria-label', 'Trocar foto de perfil');
        avatarInput.value = '';
    }
});

logoutButton?.addEventListener('click', () => {
    if (confirm('Deseja realmente sair da sua conta SafeMind?')) logoutUser();
});

document.getElementById('menu-toggle')?.addEventListener('click', event => {
    const button = event.currentTarget;
    button.style.transform = 'scale(0.88)';
    setTimeout(() => { button.style.transform = ''; }, 150);
});
