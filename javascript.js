// --- 75 ПОПУЛЯРНЫХ ГОРОДОВ РОССИИ ---
const CITY_LIST = [
    "Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург", "Казань", "Нижний Новгород", "Челябинск", "Самара", "Омск", "Ростов-на-Дону",
    "Уфа", "Красноярск", "Пермь", "Воронеж", "Волгоград", "Краснодар", "Саратов", "Тюмень", "Тольятти", "Ижевск",
    "Барнаул", "Ульяновск", "Иркутск", "Хабаровск", "Ярославль", "Владивосток", "Махачкала", "Томск", "Оренбург", "Кемерово",
    "Новокузнецк", "Рязань", "Астрахань", "Набережные Челны", "Пенза", "Киров", "Липецк", "Балашиха", "Чебоксары", "Калининград",
    "Тула", "Курск", "Ставрополь", "Севастополь", "Сочи", "Улан-Удэ", "Тверь", "Магнитогорск", "Иваново", "Брянск",
    "Белгород", "Сургут", "Владимир", "Нижний Тагил", "Архангельск", "Чита", "Калуга", "Симферополь", "Смоленск", "Волжский",
    "Курган", "Орёл", "Череповец", "Вологда", "Саранск", "Владикавказ", "Якутск", "Мурманск", "Подольск", "Тамбов",
    "Грозный", "Стерлитамак", "Петрозаводск", "Кострома", "Нижневартовск"
].sort();

// --- ТИПЫ ЖИВОТНЫХ ---
const PET_TYPES = [
    { id: 'all', name: 'Все', icon: 'fas fa-paw' },
    { id: 'dog', name: 'Собаки', icon: 'fas fa-dog' },
    { id: 'cat', name: 'Кошки', icon: 'fas fa-cat' },
    { id: 'bird', name: 'Птицы', icon: 'fas fa-dove' },
    { id: 'rodent', name: 'Грызуны', icon: 'fas fa-otter' },
    { id: 'fish', name: 'Рыбки', icon: 'fas fa-fish' }
];

// --- БАЗА ДАННЫХ ---
const DB = {
    init() {
        if (!localStorage.getItem('pet_users')) localStorage.setItem('pet_users', JSON.stringify([]));
        if (!localStorage.getItem('pet_pets')) {
            const pets = [
                { id: 1, name: 'Барсик', breed: 'Мейн-кун', age: 2, description: 'Ласковый и игривый котёнок', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400', type: 'cat', owner: 'system', city: 'Москва', forFoster: false },
                { id: 2, name: 'Рекс', breed: 'Немецкая овчарка', age: 1, description: 'Умный и преданный щенок', img: 'https://images.unsplash.com/photo-1553882809-a4f57e01e8e6?w=400', type: 'dog', owner: 'system', city: 'Санкт-Петербург', forFoster: true },
                { id: 3, name: 'Луна', breed: 'Сиамская', age: 3, description: 'Спокойная и ласковая кошечка', img: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', type: 'cat', owner: 'system', city: 'Москва', forFoster: false },
                { id: 4, name: 'Джек', breed: 'Лабрадор', age: 2, description: 'Дружелюбный пёс, обожает прогулки', img: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', type: 'dog', owner: 'system', city: 'Казань', forFoster: false },
                { id: 5, name: 'Кеша', breed: 'Волнистый попугай', age: 1, description: 'Говорящий попугайчик', img: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400', type: 'bird', owner: 'system', city: 'Новосибирск', forFoster: true },
            ];
            localStorage.setItem('pet_pets', JSON.stringify(pets));
        }
        if (!localStorage.getItem('pet_favorites')) localStorage.setItem('pet_favorites', JSON.stringify({}));
        if (!localStorage.getItem('pet_chats')) localStorage.setItem('pet_chats', JSON.stringify({}));
        if (!localStorage.getItem('pet_currentUser')) localStorage.setItem('pet_currentUser', JSON.stringify(null));
        if (!localStorage.getItem('pet_theme')) localStorage.setItem('pet_theme', 'light');
        if (!localStorage.getItem('pet_avatars')) localStorage.setItem('pet_avatars', JSON.stringify({}));
    },
    getUsers() { return JSON.parse(localStorage.getItem('pet_users')); },
    saveUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('pet_users', JSON.stringify(users));
    },
    updateUser(identifier, updates) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.email === identifier || u.phone === identifier);
        if (idx !== -1) {
            users[idx] = { ...users[idx], ...updates };
            localStorage.setItem('pet_users', JSON.stringify(users));
            const cur = DB.getCurrentUser();
            if (cur && (cur.email === identifier || cur.phone === identifier)) DB.setCurrentUser(users[idx]);
        }
    },
    findUser(login, password) {
        return this.getUsers().find(u => (u.email === login || u.phone === login) && u.password === password);
    },
    findUserByEmailOrPhone(login) {
        return this.getUsers().find(u => u.email === login || u.phone === login);
    },
    getPets() { return JSON.parse(localStorage.getItem('pet_pets')); },
    addPet(pet) {
        const pets = this.getPets();
        pet.id = Date.now();
        pets.push(pet);
        localStorage.setItem('pet_pets', JSON.stringify(pets));
    },
    getUserPets(userId) { return this.getPets().filter(p => p.owner === userId); },
    deletePet(petId) {
        const pets = this.getPets().filter(p => p.id !== petId);
        localStorage.setItem('pet_pets', JSON.stringify(pets));
    },
    getFavorites() { return JSON.parse(localStorage.getItem('pet_favorites')); },
    addFavorite(userId, petId) {
        const favs = this.getFavorites();
        if (!favs[userId]) favs[userId] = [];
        if (!favs[userId].includes(petId)) {
            favs[userId].push(petId);
            localStorage.setItem('pet_favorites', JSON.stringify(favs));
        }
    },
    removeFavorite(userId, petId) {
        const favs = this.getFavorites();
        if (favs[userId]) {
            favs[userId] = favs[userId].filter(id => id !== petId);
            localStorage.setItem('pet_favorites', JSON.stringify(favs));
        }
    },
    getUserFavorites(userId) { return this.getFavorites()[userId] || []; },
    isFavorite(userId, petId) { return this.getUserFavorites(userId).includes(petId); },
    getChats() { return JSON.parse(localStorage.getItem('pet_chats')); },
    saveChat(chatId, messages) {
        const chats = this.getChats();
        chats[chatId] = messages;
        localStorage.setItem('pet_chats', JSON.stringify(chats));
    },
    getUserChats(userId) {
        const chats = this.getChats();
        const userChats = [];
        for (const chatId in chats) {
            if (chatId.includes(userId) && chats[chatId].length > 0) {
                const petId = chatId.split('_').find(p => !p.includes('@') && !p.includes('+') && !p.includes('system'));
                const pet = this.getPets().find(p => p.id == petId);
                const lastMsg = chats[chatId][chats[chatId].length - 1];
                userChats.push({ chatId, pet, lastMessage: lastMsg, messages: chats[chatId] });
            }
        }
        return userChats;
    },
    getCurrentUser() { return JSON.parse(localStorage.getItem('pet_currentUser')); },
    setCurrentUser(user) { localStorage.setItem('pet_currentUser', JSON.stringify(user)); },
    getTheme() { return localStorage.getItem('pet_theme') || 'light'; },
    setTheme(theme) { localStorage.setItem('pet_theme', theme); },
    getAvatars() { return JSON.parse(localStorage.getItem('pet_avatars') || '{}'); },
    saveAvatar(userId, avatarData) {
        const avatars = this.getAvatars();
        avatars[userId] = avatarData;
        localStorage.setItem('pet_avatars', JSON.stringify(avatars));
    },
    getAvatar(userId) { return this.getAvatars()[userId] || null; }
};

DB.init();
if (DB.getTheme() === 'dark') document.body.classList.add('dark-theme');

// --- Глобальное состояние ---
let currentPage = 'auth';
let currentPetIndex = 0;
let filteredPets = [];
let currentChatId = null;
let currentUser = DB.getCurrentUser();
let activeFilter = 'all';
let accountType = 'person';
let justRegisteredUser = null;

let registrationState = {
    step: 'name',
    name: '', birthdate: '', email: '', phone: '', password: '',
    city: '', street: '', description: '', shelterName: ''
};

const app = document.getElementById('app');
const nav = document.getElementById('bottom-nav');

// --- Валидация ---
function isValidEmail(email) {
    const allowed = ['gmail.com', 'mail.com', 'yandex.ru'];
    const parts = email.split('@');
    return parts.length === 2 && allowed.includes(parts[1].toLowerCase());
}
function isValidPhone(phone) {
    return /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/.test(phone);
}
function isValidNickname(name) {
    return name.length >= 4 && name.length <= 16 && !/^\d+$/.test(name);
}
function isValidPassword(pass) { return pass.length >= 6; }
function isValidPetName(name) {
    return name && name.length >= 2 && name.length <= 20 && name[0] === name[0].toUpperCase();
}
function filterPets() {
    let pets = DB.getPets().filter(p => p.owner !== (currentUser?.email || currentUser?.phone));
    if (activeFilter !== 'all') pets = pets.filter(p => p.type === activeFilter);
    return pets;
}

// --- Рендер ---
function render() {
    if (!currentUser) {
        nav.style.display = 'none';
        if (currentPage === 'register') renderRegistration();
        else if (currentPage === 'accountType') renderAccountType();
        else if (currentPage === 'welcome') renderWelcome();
        else renderAuth();
    } else {
        nav.style.display = 'flex';
        const pages = {
            home: renderHome, favorites: renderFavorites, myListings: renderMyListings,
            chats: renderChatsList, profile: renderProfile, chat: renderChat, createListing: renderCreateListing
        };
        (pages[currentPage] || renderHome)();
    }
    updateNavActive();
    
    const fab = document.getElementById('fab-favorites');
    if (currentUser && currentPage === 'home') {
        if (!fab) {
            const newFab = document.createElement('button');
            newFab.id = 'fab-favorites';
            newFab.className = 'fab-favorites';
            newFab.innerHTML = '<i class="fas fa-heart"></i><span class="badge" id="fav-count">0</span>';
            document.body.appendChild(newFab);
            newFab.addEventListener('click', () => { currentPage = 'favorites'; render(); });
        }
        updateFavCount();
    } else { if (fab) fab.remove(); }
}

function updateFavCount() {
    const badge = document.getElementById('fav-count');
    if (badge && currentUser) {
        const count = DB.getUserFavorites(currentUser.email || currentUser.phone).length;
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

function updateNavActive() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === currentPage);
    });
}

function showConfirmModal(title, message, onConfirm) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `<div class="modal"><h3>${title}</h3><p>${message}</p><div class="modal-actions"><button class="btn-outline" id="modal-cancel">Отмена</button><button class="btn" id="modal-confirm">Выйти</button></div></div>`;
    document.body.appendChild(modal);
    document.getElementById('modal-cancel').onclick = () => modal.remove();
    document.getElementById('modal-confirm').onclick = () => { modal.remove(); onConfirm(); };
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

// --- Приветствие ---
function renderWelcome() {
    const userName = justRegisteredUser?.name || justRegisteredUser?.shelterName || 'друг';
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">${userName}, рады тебя видеть!</div><p style="text-align:center;color:var(--text-secondary);margin:10px 0 30px;">Аккаунт создан</p><button class="btn" id="welcome-login-btn">Войти</button></div></div>`;
    document.getElementById('welcome-login-btn').onclick = () => { currentPage = 'auth'; justRegisteredUser = null; renderAuth(); };
}

// --- Авторизация ---
function renderAuth() {
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">PetPic</div><button class="btn" id="login-btn">Войти</button><button class="btn btn-outline" id="create-profile-btn">Создать профиль</button></div></div>`;
    document.getElementById('login-btn').onclick = renderLoginForm;
    document.getElementById('create-profile-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
}

function renderLoginForm() {
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">Вход</div><div class="auth-form"><input type="text" id="login-input" placeholder="Email или телефон"><input type="password" id="login-password" placeholder="Пароль"><div id="login-error" class="error-message"></div><button class="btn" id="login-submit">Войти</button><div class="link" id="back-to-auth">Назад</div></div></div></div>`;
    document.getElementById('login-submit').onclick = login;
    document.getElementById('back-to-auth').onclick = renderAuth;
}

function login() {
    const login = document.getElementById('login-input').value.trim();
    const pass = document.getElementById('login-password').value;
    const err = document.getElementById('login-error');
    if (!login) { err.textContent = 'Введите email или телефон'; return; }
    if (!pass) { err.textContent = 'Введите пароль'; return; }
    const user = DB.findUser(login, pass);
    if (user) { currentUser = user; DB.setCurrentUser(user); currentPage = 'home'; render(); }
    else { err.textContent = 'Неверный логин или пароль'; }
}

// --- Выбор типа аккаунта ---
function renderAccountType() {
    app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-to-auth"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Выберите тип аккаунта</div><div class="account-type-selector"><div class="account-type-btn ${accountType==='person'?'active':''}" data-type="person"><i class="fas fa-user"></i><span>Персона</span></div><div class="account-type-btn ${accountType==='shelter'?'active':''}" data-type="shelter"><i class="fas fa-home"></i><span>Приют</span></div></div></div><button class="continue-btn" id="continue-type">Продолжить</button></div>`;
    document.getElementById('back-to-auth').onclick = () => { currentPage = 'auth'; render(); };
    document.querySelectorAll('.account-type-btn').forEach(btn => {
        btn.onclick = () => {
            accountType = btn.dataset.type;
            document.querySelectorAll('.account-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };
    });
    document.getElementById('continue-type').onclick = () => {
        currentPage = 'register';
        registrationState = { step: accountType === 'person' ? 'name' : 'shelterName', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };
        renderRegistration();
    };
}

// --- Регистрация ---
function renderRegistration() {
    const s = registrationState;
    
    if (s.step === 'name') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Как тебя зовут?</div><div class="input-with-icon"><i class="fas fa-user"></i><input type="text" id="reg-name" placeholder="Ваше имя" maxlength="16" value="${s.name}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
        document.getElementById('continue-btn').onclick = () => {
            const name = document.getElementById('reg-name').value.trim();
            if (!isValidNickname(name)) { document.getElementById('error-msg').textContent = 'Имя от 4 до 16 символов, не только цифры'; return; }
            s.name = name; s.step = 'birthdate'; renderRegistration();
        };
    }
    else if (s.step === 'birthdate') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Дата рождения</div><div class="input-with-icon"><i class="fas fa-calendar"></i><input type="text" id="reg-birthdate" placeholder="ДД.ММ.ГГГГ" value="${s.birthdate}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'name'; renderRegistration(); };
        const inp = document.getElementById('reg-birthdate');
        inp.addEventListener('input', e => { let v = e.target.value.replace(/\D/g,''); if(v.length>=2) v=v.slice(0,2)+'.'+v.slice(2); if(v.length>=5) v=v.slice(0,5)+'.'+v.slice(5,9); e.target.value = v.slice(0,10); });
        document.getElementById('continue-btn').onclick = () => {
            const bd = inp.value.trim();
            const m = bd.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
            if (!m) { document.getElementById('error-msg').textContent = 'Формат ДД.ММ.ГГГГ'; return; }
            const d = +m[1], mo = +m[2], y = +m[3];
            const date = new Date(y, mo-1, d);
            if (date.getDate() !== d || date.getMonth() !== mo-1) { document.getElementById('error-msg').textContent = 'Некорректная дата'; return; }
            const age = new Date().getFullYear() - y - (new Date().getMonth() < mo-1 || (new Date().getMonth() === mo-1 && new Date().getDate() < d) ? 1 : 0);
            if (age < 14) { document.getElementById('error-msg').textContent = 'Минимум 14 лет'; return; }
            if (age > 100) { document.getElementById('error-msg').textContent = 'Слишком большой возраст'; return; }
            s.birthdate = bd; s.step = 'email'; renderRegistration();
        };
    }
    else if (s.step === 'email') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Твоя почта</div><div class="input-with-icon"><i class="fas fa-envelope"></i><input type="email" id="reg-email" placeholder="example@gmail.com" value="${s.email}"></div><div id="error-msg" class="error-message"></div><button class="btn btn-outline btn-small" id="no-email-btn">Нет почты?</button></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'birthdate'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const email = document.getElementById('reg-email').value.trim();
            if (!isValidEmail(email)) { document.getElementById('error-msg').textContent = 'Используйте gmail.com, mail.com или yandex.ru'; return; }
            if (DB.findUserByEmailOrPhone(email)) { document.getElementById('error-msg').textContent = 'Уже используется'; return; }
            s.email = email; s.phone = ''; s.step = 'password'; renderRegistration();
        };
        document.getElementById('no-email-btn').onclick = () => { s.step = 'phone'; renderRegistration(); };
    }
    else if (s.step === 'phone') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Номер телефона</div><div class="input-with-icon"><i class="fas fa-phone"></i><input type="tel" id="reg-phone" placeholder="+7 (999) 123-45-67" value="${s.phone}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'email'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const phone = document.getElementById('reg-phone').value.trim();
            if (!isValidPhone(phone)) { document.getElementById('error-msg').textContent = 'Некорректный номер'; return; }
            if (DB.findUserByEmailOrPhone(phone)) { document.getElementById('error-msg').textContent = 'Уже используется'; return; }
            s.phone = phone; s.email = ''; s.step = 'password'; renderRegistration();
        };
    }
    else if (s.step === 'password' || s.step === 'shelterPassword') {
        const isShelter = s.step === 'shelterPassword';
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Придумай пароль</div><div class="input-with-icon"><i class="fas fa-lock"></i><input type="password" id="reg-pass" placeholder="Минимум 6 символов" value="${s.password}"><i class="fas fa-eye password-toggle" id="toggle-pass" style="right:15px;left:auto;"></i></div><div class="input-with-icon"><i class="fas fa-lock"></i><input type="password" id="reg-pass-confirm" placeholder="Повтори пароль"><i class="fas fa-eye password-toggle" id="toggle-confirm" style="right:15px;left:auto;"></i></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">${isShelter ? 'Зарегистрироваться' : 'Продолжить'}</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = isShelter ? 'shelterPhone' : (s.email ? 'email' : 'phone'); renderRegistration(); };
        const pi = document.getElementById('reg-pass'), ci = document.getElementById('reg-pass-confirm');
        document.getElementById('toggle-pass').onclick = () => { pi.type = pi.type === 'password' ? 'text' : 'password'; };
        document.getElementById('toggle-confirm').onclick = () => { ci.type = ci.type === 'password' ? 'text' : 'password'; };
        document.getElementById('continue-btn').onclick = () => {
            const p1 = pi.value, p2 = ci.value;
            if (!isValidPassword(p1)) { document.getElementById('error-msg').textContent = 'Минимум 6 символов'; return; }
            if (p1 !== p2) { document.getElementById('error-msg').textContent = 'Пароли не совпадают'; return; }
            s.password = p1;
            if (isShelter) {
                const newUser = { type: 'shelter', shelterName: s.shelterName, city: s.city, street: s.street, phone: s.phone, email: '', password: s.password, description: '' };
                DB.saveUser(newUser);
                justRegisteredUser = newUser;
                currentPage = 'welcome';
                registrationState = { step: 'name', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };
                render();
            } else {
                s.step = 'city'; renderRegistration();
            }
        };
    }
    else if (s.step === 'city') {
        const opts = CITY_LIST.map(c => `<option value="${c}">`).join('');
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Твой город</div><div class="onboarding-input-wrapper"><i class="fas fa-map-marker-alt"></i><input type="text" id="reg-city" placeholder="Начните вводить" class="onboarding-input" list="city-list" autocomplete="off" value="${s.city}"><datalist id="city-list">${opts}</datalist></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Зарегистрироваться</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'password'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const city = document.getElementById('reg-city').value.trim();
            if (!city || !CITY_LIST.includes(city)) { document.getElementById('error-msg').textContent = 'Выберите город из списка'; return; }
            const newUser = { type: 'person', name: s.name, birthdate: s.birthdate, email: s.email, phone: s.phone, password: s.password, city: city, description: '' };
            DB.saveUser(newUser);
            justRegisteredUser = newUser;
            currentPage = 'welcome';
            registrationState = { step: 'name', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };
            render();
        };
    }
    else if (s.step === 'shelterName') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Название приюта</div><div class="input-with-icon"><i class="fas fa-home"></i><input type="text" id="reg-shelter" placeholder="Название" maxlength="50" value="${s.shelterName}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
        document.getElementById('continue-btn').onclick = () => {
            const name = document.getElementById('reg-shelter').value.trim();
            if (name.length < 2) { document.getElementById('error-msg').textContent = 'Минимум 2 символа'; return; }
            s.shelterName = name; s.step = 'shelterCity'; renderRegistration();
        };
    }
    else if (s.step === 'shelterCity') {
        const opts = CITY_LIST.map(c => `<option value="${c}">`).join('');
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Город приюта</div><div class="onboarding-input-wrapper"><i class="fas fa-map-marker-alt"></i><input type="text" id="reg-city" placeholder="Начните вводить" class="onboarding-input" list="city-list" autocomplete="off" value="${s.city}"><datalist id="city-list">${opts}</datalist></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterName'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const city = document.getElementById('reg-city').value.trim();
            if (!city || !CITY_LIST.includes(city)) { document.getElementById('error-msg').textContent = 'Выберите город из списка'; return; }
            s.city = city; s.step = 'shelterStreet'; renderRegistration();
        };
    }
    else if (s.step === 'shelterStreet') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Адрес приюта</div><div class="input-with-icon"><i class="fas fa-road"></i><input type="text" id="reg-street" placeholder="Улица и номер дома" value="${s.street}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterCity'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const street = document.getElementById('reg-street').value.trim();
            if (street.length < 5) { document.getElementById('error-msg').textContent = 'Введите полный адрес'; return; }
            s.street = street; s.step = 'shelterPhone'; renderRegistration();
        };
    }
    else if (s.step === 'shelterPhone') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Телефон владельца</div><div class="input-with-icon"><i class="fas fa-phone"></i><input type="tel" id="reg-phone" placeholder="+7 (999) 123-45-67" value="${s.phone}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterStreet'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const phone = document.getElementById('reg-phone').value.trim();
            if (!isValidPhone(phone)) { document.getElementById('error-msg').textContent = 'Некорректный номер'; return; }
            if (DB.findUserByEmailOrPhone(phone)) { document.getElementById('error-msg').textContent = 'Номер уже используется'; return; }
            s.phone = phone; s.step = 'shelterPassword'; renderRegistration();
        };
    }
}

// --- ГЛАВНЫЙ ЭКРАН СО СВАЙПАМИ ---
function renderHome() {
    filteredPets = filterPets();
    const userId = currentUser.email || currentUser.phone;
    
    app.innerHTML = `
        <div class="page-container">
            <div class="header">
                <div class="header-top">
                    <h2>PetPic</h2>
                    <div class="city-badge"><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</div>
                </div>
                <div class="filter-chips">
                    ${PET_TYPES.map(t => `
                        <div class="filter-chip ${activeFilter === t.id ? 'active' : ''}" data-filter="${t.id}">
                            <i class="${t.icon}"></i> ${t.name}
                        </div>
                    `).join('')}
                </div>
            </div>
            
            ${filteredPets.length === 0 ? `
                <div style="text-align: center; padding: 60px 20px; color: var(--text-secondary);">
                    <i class="fas fa-paw" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                    <h3>Питомцев пока нет</h3>
                    <p>Попробуйте изменить фильтр</p>
                </div>
            ` : `
                ${(() => {
                    if (currentPetIndex >= filteredPets.length) currentPetIndex = 0;
                    const pet = filteredPets[currentPetIndex];
                    const isFav = DB.isFavorite(userId, pet.id);
                    return `
                        <div class="swipe-container">
                            <div class="card" id="current-card">
                                <div class="card-img" style="background-image: url('${pet.img}')">
                                    <button id="card-fav-btn" style="position: absolute; top: 15px; right: 15px; background: rgba(255,255,255,0.9); border: none; width: 44px; height: 44px; border-radius: 50%; cursor: pointer; color: ${isFav ? '#ff4757' : '#666'}; font-size: 22px;">
                                        <i class="fas fa-heart"></i>
                                    </button>
                                    ${pet.forFoster ? '<span style="position: absolute; top: 15px; left: 15px; background: var(--success-color); color: white; padding: 6px 12px; border-radius: 30px; font-size: 12px; font-weight: 600;">Передержка</span>' : ''}
                                </div>
                                <div class="card-info">
                                    <h3>${pet.name}, ${pet.age} ${pet.age === 1 ? 'год' : pet.age < 5 ? 'года' : 'лет'}</h3>
                                    <p><i class="fas fa-paw"></i> ${pet.breed}</p>
                                    <p><i class="fas fa-map-marker-alt"></i> ${pet.city || 'Не указан'}</p>
                                    <div class="card-description">
                                        <p>${pet.description || 'Описание отсутствует'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="swipe-buttons">
                            <div class="circle-btn nope" id="swipe-left"><i class="fas fa-times"></i></div>
                            <div class="circle-btn like" id="swipe-right"><i class="fas fa-heart"></i></div>
                        </div>
                    `;
                })()}
            `}
        </div>
    `;
    
    if (filteredPets.length > 0) {
        const pet = filteredPets[currentPetIndex];
        
        // Кнопка избранного на карточке
        document.getElementById('card-fav-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            if (DB.isFavorite(userId, pet.id)) {
                DB.removeFavorite(userId, pet.id);
            } else {
                DB.addFavorite(userId, pet.id);
            }
            updateFavCount();
            renderHome();
        });
        
        // Свайпы
        const card = document.getElementById('current-card');
        let startX = 0;
        let currentX = 0;
        
        card.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            card.style.transition = 'none';
        });
        
        card.addEventListener('touchmove', (e) => {
            currentX = e.touches[0].clientX;
            const diff = currentX - startX;
            card.style.transform = `translateX(${diff}px) rotate(${diff * 0.1}deg)`;
        });
        
        card.addEventListener('touchend', (e) => {
            card.style.transition = 'transform 0.3s ease';
            const diff = currentX - startX;
            
            if (Math.abs(diff) > 100) {
                // Свайп вправо - лайк
                if (diff > 0) {
                    card.style.transform = `translateX(500px) rotate(30deg)`;
                    DB.addFavorite(userId, pet.id);
                    updateFavCount();
                    setTimeout(() => {
                        currentPetIndex++;
                        renderHome();
                    }, 200);
                } 
                // Свайп влево - дизлайк
                else {
                    card.style.transform = `translateX(-500px) rotate(-30deg)`;
                    setTimeout(() => {
                        currentPetIndex++;
                        renderHome();
                    }, 200);
                }
            } else {
                // Возврат на место
                card.style.transform = '';
            }
        });
        
        // Кнопки свайпов
        document.getElementById('swipe-left').addEventListener('click', () => {
            card.style.transition = 'transform 0.3s ease';
            card.style.transform = `translateX(-500px) rotate(-30deg)`;
            setTimeout(() => {
                currentPetIndex++;
                renderHome();
            }, 200);
        });
        
        document.getElementById('swipe-right').addEventListener('click', () => {
            card.style.transition = 'transform 0.3s ease';
            card.style.transform = `translateX(500px) rotate(30deg)`;
            DB.addFavorite(userId, pet.id);
            updateFavCount();
            setTimeout(() => {
                currentPetIndex++;
                renderHome();
            }, 200);
        });
    }
    
    // Фильтры
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            activeFilter = chip.dataset.filter;
            currentPetIndex = 0;
            renderHome();
        });
    });
}

// --- Избранное ---
function renderFavorites() {
    const userId = currentUser.email || currentUser.phone;
    const pets = DB.getPets().filter(p => DB.getUserFavorites(userId).includes(p.id));
    app.innerHTML = `<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>Избранное</h2></div>${pets.length ? `<div class="favorites-list">${pets.map(p => `<div class="favorite-item"><div class="favorite-img" style="background-image:url('${p.img}')"></div><div class="favorite-info"><h4>${p.name}, ${p.age} ${p.age===1?'год':p.age<5?'года':'лет'}</h4><p>${p.breed}</p></div><button class="favorite-chat-btn" data-id="${p.id}">Написать</button></div>`).join('')}</div>` : '<p style="text-align:center;">Нет избранных</p>'}</div>`;
    document.getElementById('back-btn').onclick = () => { currentPage = 'home'; render(); };
    document.querySelectorAll('.favorite-chat-btn').forEach(b => b.onclick = e => { e.stopPropagation(); const pet = DB.getPets().find(p => p.id == b.dataset.id); if (pet) { currentChatId = `${userId}_${pet.id}`; if (!DB.getChats()[currentChatId]) DB.saveChat(currentChatId, []); currentPage = 'chat'; render(); } });
}

// --- Список чатов ---
function renderChatsList() {
    const chats = DB.getUserChats(currentUser.email || currentUser.phone);
    app.innerHTML = `<div class="page-container"><h2>Чаты</h2>${chats.length ? `<div class="chats-list">${chats.map(c => `<div class="chat-item" data-id="${c.chatId}"><div class="chat-avatar" style="background-image:url('${c.pet?.img||''}')"></div><div class="chat-info"><h4>${c.pet?.name||'Питомец'}</h4><p>${c.lastMessage?.text||'Нет сообщений'}</p></div><i class="fas fa-chevron-right"></i></div>`).join('')}</div>` : '<p style="text-align:center;">Нет чатов</p>'}</div>`;
    document.querySelectorAll('.chat-item').forEach(i => i.onclick = () => { currentChatId = i.dataset.id; currentPage = 'chat'; render(); });
}

// --- Чат ---
function renderChat() {
    const pet = DB.getPets().find(p => p.id == currentChatId.split('_')[1]);
    const msgs = DB.getChats()[currentChatId] || [];
    app.innerHTML = `<div class="page-container chat-window"><div style="display:flex;align-items:center;gap:10px;margin-bottom:15px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><div class="chat-avatar" style="width:40px;height:40px;background-image:url('${pet?.img||''}')"></div><h3>${pet?.name||'Питомец'}</h3></div><div class="messages" id="msg-container">${msgs.map(m => `<div class="message ${m.sender===(currentUser.email||currentUser.phone)?'own':''}">${m.text}</div>`).join('')}</div><div class="chat-input-area"><input type="text" id="chat-input" placeholder="Сообщение..."><button class="btn" id="send-btn"><i class="fas fa-paper-plane"></i></button></div></div>`;
    document.getElementById('msg-container').scrollTop = document.getElementById('msg-container').scrollHeight;
    document.getElementById('back-btn').onclick = () => { currentPage = 'chats'; render(); };
    const send = () => {
        const txt = document.getElementById('chat-input').value.trim(); if (!txt) return;
        const chats = DB.getChats(); if (!chats[currentChatId]) chats[currentChatId] = [];
        chats[currentChatId].push({ sender: currentUser.email || currentUser.phone, text: txt });
        setTimeout(() => { chats[currentChatId].push({ sender: 'pet', text: ['Привет!','Как дела?','👍'][Math.floor(Math.random()*3)] }); DB.saveChat(currentChatId, chats[currentChatId]); if (currentPage === 'chat') renderChat(); }, 500);
        DB.saveChat(currentChatId, chats[currentChatId]); document.getElementById('chat-input').value = ''; renderChat();
    };
    document.getElementById('send-btn').onclick = send;
    document.getElementById('chat-input').onkeypress = e => { if (e.key === 'Enter') send(); };
}

// --- Мои объявления ---
function renderMyListings() {
    const my = DB.getUserPets(currentUser.email || currentUser.phone);
    app.innerHTML = `<div class="page-container"><h2>Мои объявления</h2><button class="btn add-listing-btn" id="add-btn"><i class="fas fa-plus"></i> Создать объявление</button>${my.length ? `<div class="listings-list">${my.map(p => `<div class="listing-item"><div class="listing-img" style="background-image:url('${p.img}')"></div><div class="listing-info"><h4>${p.name}, ${p.age} ${p.age===1?'год':p.age<5?'года':'лет'}</h4><p>${p.breed}</p>${p.forFoster?'<span style="color:var(--success-color);"><i class="fas fa-home"></i> Передержка</span>':''}</div><button class="btn-outline btn-small" data-del="${p.id}"><i class="fas fa-trash"></i></button></div>`).join('')}</div>` : '<p style="text-align:center;">Нет объявлений</p>'}</div>`;
    document.getElementById('add-btn').onclick = () => { currentPage = 'createListing'; render(); };
    document.querySelectorAll('[data-del]').forEach(b => b.onclick = e => { e.stopPropagation(); if (confirm('Удалить?')) { DB.deletePet(+b.dataset.del); renderMyListings(); } });
}

// --- Создание объявления ---
function renderCreateListing() {
    app.innerHTML = `<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>Новое объявление</h2></div><div class="create-listing-form"><div class="form-group"><label><i class="fas fa-paw"></i> Имя питомца</label><input type="text" id="pet-name" placeholder="Например: Барсик"></div><div class="form-group"><label><i class="fas fa-tag"></i> Тип</label><select id="pet-type">${PET_TYPES.filter(t=>t.id!=='all').map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select></div><div class="form-group"><label><i class="fas fa-dna"></i> Порода</label><input type="text" id="pet-breed" placeholder="Мейн-кун"></div><div class="form-group"><label><i class="fas fa-birthday-cake"></i> Возраст (лет)</label><input type="number" id="pet-age" min="0" max="30"></div><div class="form-group"><label><i class="fas fa-align-left"></i> Описание</label><textarea id="pet-desc"></textarea></div><div class="form-group"><label><i class="fas fa-camera"></i> Фото</label><div class="photo-upload-area" id="photo-up"><i class="fas fa-cloud-upload-alt"></i><p>Нажмите для загрузки</p></div><input type="file" id="pet-photo" accept="image/*" style="display:none;"><div id="photo-prev" class="photo-preview hidden"></div></div><div class="switch-group"><span><i class="fas fa-home"></i> Нужна передержка</span><label class="switch"><input type="checkbox" id="pet-foster"><span class="slider"></span></label></div><div id="form-error" class="error-message"></div><div id="form-success" class="success-message"></div><button class="btn btn-success" id="submit-btn"><i class="fas fa-check"></i> Выложить</button></div></div>`;
    document.getElementById('back-btn').onclick = () => { currentPage = 'myListings'; render(); };
    let photoData = '';
    const photoInp = document.getElementById('pet-photo'), photoUp = document.getElementById('photo-up'), photoPrev = document.getElementById('photo-prev');
    photoUp.onclick = () => photoInp.click();
    photoInp.onchange = e => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onload = ev => { photoData = ev.target.result; photoPrev.style.backgroundImage = `url('${photoData}')`; photoPrev.classList.remove('hidden'); photoUp.classList.add('hidden'); }; r.readAsDataURL(f); } };
    document.getElementById('submit-btn').onclick = () => {
        const name = document.getElementById('pet-name').value.trim();
        const type = document.getElementById('pet-type').value;
        const breed = document.getElementById('pet-breed').value.trim();
        const age = +document.getElementById('pet-age').value;
        const desc = document.getElementById('pet-desc').value.trim();
        const foster = document.getElementById('pet-foster').checked;
        const err = document.getElementById('form-error'), suc = document.getElementById('form-success');
        err.textContent = suc.textContent = '';
        if (!isValidPetName(name)) { err.textContent = 'Имя с большой буквы, 2-20 символов'; return; }
        if (!breed) { err.textContent = 'Укажите породу'; return; }
        if (isNaN(age) || age < 0 || age > 30) { err.textContent = 'Возраст 0-30 лет'; return; }
        if (!desc) { err.textContent = 'Добавьте описание'; return; }
        if (!photoData) { err.textContent = 'Загрузите фото'; return; }
        DB.addPet({ id: Date.now(), name, breed, age, description: desc, img: photoData, type, owner: currentUser.email || currentUser.phone, city: currentUser.city, forFoster: foster });
        suc.textContent = 'Успешно опубликовано!';
        setTimeout(() => { currentPage = 'myListings'; render(); }, 1500);
    };
}

// --- Профиль ---
function renderProfile() {
    const isPerson = currentUser.type === 'person';
    const userId = currentUser.email || currentUser.phone;
    const av = DB.getAvatar(userId);
    app.innerHTML = `<div class="page-container"><div class="profile-header"><div class="profile-avatar" id="prof-av" style="${av?`background-image:url('${av}')`:''}">${!av?`<div class="avatar-placeholder"><i class="fas fa-${isPerson?'user':'home'}"></i></div>`:''}<div class="avatar-overlay"><i class="fas fa-camera"></i></div></div><input type="file" id="av-inp" accept="image/*" style="display:none;"><h2>${isPerson?currentUser.name:currentUser.shelterName}</h2><div class="profile-type-badge">${isPerson?'Персона':'Приют'}</div></div><div class="profile-info">${isPerson?`<p><i class="fas fa-envelope"></i> ${currentUser.email||currentUser.phone}</p><p><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</p><p><i class="fas fa-calendar"></i> ${currentUser.birthdate}</p>`:`<p><i class="fas fa-phone"></i> ${currentUser.phone}</p><p><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</p><p><i class="fas fa-road"></i> ${currentUser.street}</p>`}</div><div class="description-edit-area"><div class="description-label"><span><i class="fas fa-info-circle"></i> ${isPerson?'О себе':'О приюте'}</span><button class="btn-outline btn-small" id="edit-desc" style="border-radius:30px;"><i class="fas fa-pen"></i></button></div><div id="desc-view">${currentUser.description||(isPerson?'Добавьте описание...':'Добавьте описание приюта...')}</div><div id="desc-edit" class="hidden"><textarea id="desc-inp" class="description-textarea">${currentUser.description||''}</textarea><div class="description-actions"><button class="btn" id="save-desc">Сохранить</button><button class="btn-outline" id="cancel-desc">Отмена</button></div></div></div><div class="theme-toggle"><span><i class="fas fa-moon"></i> Тёмная тема</span><label class="switch"><input type="checkbox" id="theme-tog" ${DB.getTheme()==='dark'?'checked':''}><span class="slider"></span></label></div><button class="btn btn-outline logout-btn" id="logout-btn">Выйти</button></div>`;
    document.getElementById('prof-av').onclick = () => document.getElementById('av-inp').click();
    document.getElementById('av-inp').onchange = e => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onload = ev => { DB.saveAvatar(userId, ev.target.result); document.getElementById('prof-av').style.backgroundImage = `url('${ev.target.result}')`; document.getElementById('prof-av').innerHTML = '<div class="avatar-overlay"><i class="fas fa-camera"></i></div>'; }; r.readAsDataURL(f); } };
    const v = document.getElementById('desc-view'), ed = document.getElementById('desc-edit');
    document.getElementById('edit-desc').onclick = () => { v.classList.add('hidden'); ed.classList.remove('hidden'); };
    document.getElementById('cancel-desc').onclick = () => { v.classList.remove('hidden'); ed.classList.add('hidden'); };
    document.getElementById('save-desc').onclick = () => { const nd = document.getElementById('desc-inp').value.trim(); currentUser.description = nd; DB.updateUser(userId, { description: nd }); v.textContent = nd || (isPerson ? 'Добавьте описание...' : 'Добавьте описание приюта...'); v.classList.remove('hidden'); ed.classList.add('hidden'); };
    document.getElementById('theme-tog').onchange = e => { DB.setTheme(e.target.checked ? 'dark' : 'light'); document.body.classList.toggle('dark-theme', e.target.checked); };
    document.getElementById('logout-btn').onclick = () => showConfirmModal('Выход', 'Вы уверены?', () => { DB.setCurrentUser(null); currentUser = null; currentPage = 'auth'; render(); });
}

// Навигация
document.addEventListener('click', e => { const n = e.target.closest('.nav-item'); if (n) { currentPage = n.dataset.page; currentPetIndex = 0; render(); } });
render();