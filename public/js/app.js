let csrfToken = null;

async function initialize() {
    try {
        const response = await fetch('/api/csrf-token');
        const data = await response.json();

        csrfToken = data.token;

        await loadAdvertisements();
    } catch (error) {
        console.error(error);
    }
}

async function api(url, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (csrfToken && options.method && options.method !== 'GET') {
        headers['X-CSRF-Token'] = csrfToken;
    }

    const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'same-origin'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'خطا در درخواست');
    }

    return data;
}

// Modal

document.getElementById('loginBtn').onclick = () => {
    document.getElementById('authModal').classList.add('active');
};

function closeModal() {
    document.getElementById('authModal').classList.remove('active');
}

function closeAdvertModal() {
    document.getElementById('advertModal').classList.remove('active');
}

// Register

async function register() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const data = await api('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        showMessage('ثبت‌نام موفق بود.');

        closeModal();

    } catch (error) {
        showMessage(error.message);
    }
}

// Login

async function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        await api('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password
            })
        });

        closeModal();
        location.reload();

    } catch (error) {
        showMessage(error.message);
    }
}

function showMessage(message) {
    document.getElementById('authMessage').textContent = message;
}

// Games

function selectGame(slug) {
    location.href = `/games.html?game=${encodeURIComponent(slug)}`;
}

// Advertisements

document.getElementById('advertiseBtn').onclick = () => {
    document.getElementById('advertModal').classList.add('active');
};

async function loadAdvertisements() {
    const container = document.getElementById('serverList');

    try {
        const data = await api('/api/advertisements');

        container.replaceChildren();

        if (!data.advertisements.length) {
            container.textContent = 'هنوز سرور تأییدشده‌ای ثبت نشده است.';
            return;
        }

        data.advertisements.forEach(server => {
            const card = document.createElement('article');
            card.className = 'server-item';

            const title = document.createElement('h3');
            title.textContent = server.title;

            const game = document.createElement('p');
            game.textContent = `بازی: ${server.game}`;

            const address = document.createElement('p');
            address.textContent = `آدرس: ${server.address}`;

            const description = document.createElement('p');
            description.textContent = server.description || '';

            card.append(title, game, address, description);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = 'خطا در دریافت سرورها.';
    }
}

async function submitAdvertisement() {
    try {
        await api('/api/advertisements', {
            method: 'POST',
            body: JSON.stringify({
                title: document.getElementById('advertTitle').value,
                address: document.getElementById('advertAddress').value,
                game: document.getElementById('advertGame').value,
                description: document.getElementById('advertDescription').value
            })
        });

        alert('درخواست معرفی سرور ثبت شد و منتظر بررسی است.');

        closeAdvertModal();

    } catch (error) {
        alert(error.message);
    }
}

// Current user

async function checkUser() {
    try {
        const data = await api('/api/auth/me');

        if (data.user) {
            document.getElementById('loginBtn').textContent =
                data.user.username;
        }
    } catch (error) {
        console.error(error);
    }
}

initialize();
checkUser();
