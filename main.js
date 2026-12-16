
const root = document.documentElement;

// ===============================
// ТЕМА САЙТА
// ===============================

const savedTheme = localStorage.getItem('student-diary-theme');
root.dataset.theme = savedTheme || 'light';

function updateThemeButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
        const dark = root.dataset.theme === 'dark';

        button.textContent = dark ? '☀' : '☾';

        button.setAttribute(
            'aria-label',
            dark ? 'Включить светлую тему' : 'Включить тёмную тему'
        );

        button.title = dark ? 'Светлая тема' : 'Тёмная тема';
    });
}

function toggleTheme() {
    root.dataset.theme =
        root.dataset.theme === 'dark' ? 'light' : 'dark';

    localStorage.setItem('student-diary-theme', root.dataset.theme);

    updateThemeButtons();
}

document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    button.addEventListener('click', toggleTheme);
});

updateThemeButtons();


// ===============================
// ДАТА
// ===============================

const dateElement = document.querySelector('#datetime');

if (dateElement) {
    const now = new Date();

    let formatted = now.toLocaleDateString('ru-RU', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    formatted =
        formatted.charAt(0).toUpperCase() + formatted.slice(1);

    dateElement.textContent = formatted;
}


// ===============================
// МОБИЛЬНОЕ МЕНЮ
// ===============================

const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.mobile-overlay');
const menuButton = document.querySelector('[data-menu-toggle]');

function closeMenu() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('show');
}

menuButton?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    overlay?.classList.toggle('show');
});

overlay?.addEventListener('click', closeMenu);

document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', closeMenu);
});


// ===============================
// РЕГИСТРАЦИЯ
// ===============================

const registerForm = document.querySelector('#register-form');

registerForm?.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.querySelector('#full-name').value.trim();
    const email = document.querySelector('#register-email').value.trim();
    const password = document.querySelector('#register-password').value;
    const confirm = document.querySelector('#confirm-password').value;

    const error = document.querySelector('#register-error');

    error.textContent = '';

    if (password.length < 8) {
        error.textContent =
            'Пароль должен содержать не менее 8 символов.';
        return;
    }

    if (password !== confirm) {
        error.textContent = 'Пароли не совпадают.';
        return;
    }

    localStorage.setItem(
        'student-diary-user',
        JSON.stringify({ name, email })
    );

    window.location.href = 'dashboard.html';
});


// ===============================
// ВХОД
// ===============================

const loginForm = document.querySelector('#login-form');

loginForm?.addEventListener('submit', event => {
    event.preventDefault();

    const email = document.querySelector('#login-email').value.trim();
    const password = document.querySelector('#login-password').value;

    const error = document.querySelector('#login-error');

    error.textContent = '';

    if (!email || !password) {
        error.textContent = 'Заполните все поля.';
        return;
    }

    const user = JSON.parse(
        localStorage.getItem('student-diary-user') || 'null'
    );

    if (!user || user.email !== email) {
        error.textContent =
            'Пользователь не найден. Сначала зарегистрируйтесь.';
        return;
    }

    window.location.href = 'dashboard.html';
});


// ===============================
// ДАННЫЕ ПОЛЬЗОВАТЕЛЯ
// ===============================

const user = JSON.parse(
    localStorage.getItem('student-diary-user') || 'null'
);

if (user) {

    // Имя пользователя
    document.querySelectorAll(
        '[data-user-name], [data-profile-name]'
    ).forEach(element => {
        element.textContent = user.name;
    });

    // Инициалы пользователя
    document.querySelectorAll('[data-user-initials]').forEach(element => {

        const initials = user.name
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part[0] || '')
            .join('')
            .toUpperCase();

        element.textContent = initials || 'СТ';
    });

    // Электронная почта
    document.querySelectorAll('[data-profile-email]').forEach(element => {
        element.textContent = user.email || 'Не указана';
    });
}


// ===============================
// КАРТОЧКА ПРОФИЛЯ
// ===============================

const profileCard = document.querySelector('#profile-card');

const profileBackdrop = document.querySelector(
    '[data-profile-backdrop]'
);

const profileTriggers = document.querySelectorAll(
    '[data-profile-toggle]'
);

const profileClose = document.querySelector(
    '[data-profile-close]'
);


// Закрытие профиля
function closeProfile() {

    if (!profileCard) return;

    profileCard.hidden = true;

    profileCard.setAttribute('aria-hidden', 'true');

    if (profileBackdrop) {
        profileBackdrop.hidden = true;
    }

    profileTriggers.forEach(button => {
        button.setAttribute('aria-expanded', 'false');
    });
}


// Открытие и переключение профиля
function toggleProfile() {

    if (!profileCard) return;

    const willOpen = profileCard.hidden;

    profileCard.hidden = !willOpen;

    profileCard.setAttribute(
        'aria-hidden',
        String(!willOpen)
    );

    if (profileBackdrop) {
        profileBackdrop.hidden = !willOpen;
    }

    profileTriggers.forEach(button => {
        button.setAttribute(
            'aria-expanded',
            String(willOpen)
        );
    });
}


// Нажатие на имя или аватар
profileTriggers.forEach(button => {
    button.addEventListener('click', toggleProfile);
});


// Кнопка закрытия
profileClose?.addEventListener('click', closeProfile);


// Нажатие вне карточки
profileBackdrop?.addEventListener('click', closeProfile);


// Закрытие клавишей Escape
document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
        closeProfile();
    }

});


// ===============================
// ВЫХОД ИЗ АККАУНТА
// ===============================

document.querySelectorAll('[data-logout]').forEach(button => {

    button.addEventListener('click', () => {

        localStorage.removeItem('student-diary-user');

        window.location.href = 'login.html';

    });

});
