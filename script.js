                    /* =========================================================
   PROLINK — SCRIPT.JS
   ========================================================= */


/* =========================================================
   DEMO DATA
   ========================================================= */

const demoProfiles = [
    {
        id: 1,
        userId: null,
        name: "Алексей Морозов",
        profession: "Фотограф",
        category: "Фотограф",
        city: "Рига",
        description:
            "Профессиональный фотограф. Снимаю людей, мероприятия, автомобили и коммерческие проекты.",
        skills: ["Портрет", "Свадьбы", "Lightroom", "Photoshop"],
        experience: "7 лет",
        price: "от 80 €",
        phone: "",
        telegram: "",
        image:
            "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800"
    },

    {
        id: 2,
        userId: null,
        name: "Дмитрий Волков",
        profession: "Frontend Developer",
        category: "Программист",
        city: "Рига",
        description:
            "Разрабатываю современные сайты и веб-приложения. Работаю с HTML, CSS, JavaScript и React.",
        skills: ["JavaScript", "React", "HTML", "CSS"],
        experience: "5 лет",
        price: "от 30 €/час",
        phone: "",
        telegram: "",
        image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
    },

    {
        id: 3,
        userId: null,
        name: "Сергей Иванов",
        profession: "Водитель грузовика",
        category: "Грузоперевозки",
        city: "Даугавпилс",
        description:
            "Занимаюсь грузоперевозками по Латвии и Европе. Аккуратность и соблюдение сроков.",
        skills: ["Грузоперевозки", "Европа", "Доставка"],
        experience: "10 лет",
        price: "Договорная",
        phone: "",
        telegram: "",
        image:
            "https://images.unsplash.com/photo-1601584115197-04ecc0da31d8?w=800"
    },

    {
        id: 4,
        userId: null,
        name: "Анна Петрова",
        profession: "Графический дизайнер",
        category: "Дизайнер",
        city: "Рига",
        description:
            "Создаю логотипы, фирменный стиль, рекламные материалы и дизайн для социальных сетей.",
        skills: ["Figma", "Photoshop", "Branding", "UI/UX"],
        experience: "4 года",
        price: "от 50 €",
        phone: "",
        telegram: "",
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
    }
];


/* =========================================================
   LOCAL STORAGE — USERS
   ========================================================= */

function getUsers() {

    try {

        const saved =
            localStorage.getItem("prolink_users");

        if (saved) {

            const users = JSON.parse(saved);

            if (Array.isArray(users)) {
                return users;
            }

        }

    } catch (error) {

        console.error(
            "Ошибка загрузки пользователей:",
            error
        );

    }

    return [];
}


function saveUsers(users) {

    try {

        localStorage.setItem(
            "prolink_users",
            JSON.stringify(users)
        );

    } catch (error) {

        console.error(
            "Ошибка сохранения пользователей:",
            error
        );

    }

}


/* =========================================================
   CURRENT USER
   ========================================================= */

function getCurrentUser() {

    try {

        const saved =
            localStorage.getItem(
                "prolink_current_user"
            );

        if (saved) {

            return JSON.parse(saved);

        }

    } catch (error) {

        console.error(
            "Ошибка загрузки текущего пользователя:",
            error
        );

    }

    return null;
}


function setCurrentUser(user) {

    try {

        if (user) {

            localStorage.setItem(
                "prolink_current_user",
                JSON.stringify(user)
            );

        } else {

            localStorage.removeItem(
                "prolink_current_user"
            );

        }

    } catch (error) {

        console.error(
            "Ошибка сохранения текущего пользователя:",
            error
        );

    }

}


/* =========================================================
   LOCAL STORAGE — PROFILES
   ========================================================= */

function getProfiles() {

    try {

        const saved =
            localStorage.getItem(
                "prolink_profiles"
            );

        if (saved) {

            const profiles =
                JSON.parse(saved);

            if (Array.isArray(profiles)) {

                return profiles;

            }

        }

    } catch (error) {

        console.error(
            "Ошибка загрузки профилей:",
            error
        );

    }


    localStorage.setItem(
        "prolink_profiles",
        JSON.stringify(demoProfiles)
    );

    return [...demoProfiles];
}


function saveProfiles(profiles) {

    try {

        localStorage.setItem(
            "prolink_profiles",
            JSON.stringify(profiles)
        );

        return true;

    } catch (error) {

        console.error(
            "Ошибка сохранения профилей:",
            error
        );

        alert(
            "Не удалось сохранить анкету. Возможно, фотография слишком большая."
        );

        return false;

    }

}


/* =========================================================
   AUTH MODAL
   ========================================================= */

function openAuthModal() {

    const modal =
        document.getElementById(
            "authModal"
        );

    if (!modal) {
        return;
    }

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

    showLogin();

}


function closeAuthModal() {

    const modal =
        document.getElementById(
            "authModal"
        );

    if (!modal) {
        return;
    }

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


function showLogin() {

    const title =
        document.getElementById(
            "authTitle"
        );

    const loginForm =
        document.getElementById(
            "loginForm"
        );

    const registerForm =
        document.getElementById(
            "registerForm"
        );


    if (title) {
        title.textContent = "Вход";
    }

    if (loginForm) {
        loginForm.style.display = "block";
    }

    if (registerForm) {
        registerForm.style.display = "none";
    }

}


function showRegister() {

    const title =
        document.getElementById(
            "authTitle"
        );

    const loginForm =
        document.getElementById(
            "loginForm"
        );

    const registerForm =
        document.getElementById(
            "registerForm"
        );


    if (title) {
        title.textContent = "Регистрация";
    }

    if (loginForm) {
        loginForm.style.display = "none";
    }

    if (registerForm) {
        registerForm.style.display = "block";
    }

}


/* =========================================================
   CREATE PROFILE ACCESS
   ========================================================= */

function handleCreateProfile() {

    const user =
        getCurrentUser();


    if (!user) {

        openAuthModal();

        return;

    }


    openCreateModal();

}




function updateSideMenuCreateButton() {

    const button = document.querySelector(
        ".side-menu-item.create"
    );

    if (!button) return;

    const user = getCurrentUser();
    const profiles = getProfiles();

    const existingProfile = user
        ? profiles.find(
            profile =>
                Number(profile.userId) === Number(user.id)
        )
        : null;

    if (existingProfile) {

        button.innerHTML = `
            <span>✏️</span>
            <strong>Редактировать анкету</strong>
        `;

        button.onclick = function() {
            sideMenuAction(() => {
                openEditProfile(existingProfile.id);
            });
        };

    } else {

        button.innerHTML = `
            <span>➕</span>
            <strong>Создать анкету</strong>
        `;

        button.onclick = function() {
            sideMenuAction(handleCreateProfile);
        };

    }
}



/* =========================================================
   REGISTER
   ========================================================= */

function registerUser(event) {

    event.preventDefault();


    const username =
        document
            .getElementById("registerUsername")
            .value
            .trim();


    const password =
        document
            .getElementById("registerPassword")
            .value;


    const password2 =
        document
            .getElementById("registerPassword2")
            .value;


    if (username.length < 3) {

        alert(
            "Логин должен содержать минимум 3 символа."
        );

        return;

    }


    if (!/^[a-zA-Zа-яА-Я0-9_.-]+$/.test(username)) {

        alert(
            "Логин может содержать только буквы, цифры, _, - и ."
        );

        return;

    }


    if (password.length < 6) {

        alert(
            "Пароль должен содержать минимум 6 символов."
        );

        return;

    }


    if (password !== password2) {

        alert(
            "Пароли не совпадают."
        );

        return;

    }


    const users =
        getUsers();


    const exists =
        users.some(
            user =>
                user.username.toLowerCase() ===
                username.toLowerCase()
        );


    if (exists) {

        alert(
            "Пользователь с таким логином уже существует."
        );

        return;

    }


    const newUser = {

        id: Date.now(),

        username: username,

        password: password

    };


    users.push(newUser);

    saveUsers(users);


    setCurrentUser({

        id: newUser.id,

        username: newUser.username

    });


    document
        .getElementById("registerForm")
        .reset();


    closeAuthModal();

    updateUserMenu();
    renderTopUsers();


    alert(
        `Аккаунт "${username}" успешно создан!`
    );

}


/* =========================================================
   LOGIN
   ========================================================= */

function loginUser(event) {

    event.preventDefault();


    const username =
        document
            .getElementById("loginUsername")
            .value
            .trim();


    const password =
        document
            .getElementById("loginPassword")
            .value;


    const users =
        getUsers();


    const user =
        users.find(
            user =>
                user.username.toLowerCase() ===
                username.toLowerCase() &&
                user.password === password
        );


    if (!user) {

        alert(
            "Неверный логин или пароль."
        );

        return;

    }


    setCurrentUser({

        id: user.id,

        username: user.username

    });


    document
        .getElementById("loginForm")
        .reset();


    closeAuthModal();

    updateUserMenu();


    alert(
        `Вы вошли как ${user.username}!`
    );

}


/* =========================================================
   LOGOUT
   ========================================================= */

function logout() {

    const user =
        getCurrentUser();


    if (!user) {
        return;
    }


    const confirmed =
        confirm(
            `Выйти из аккаунта "${user.username}"?`
        );


    if (!confirmed) {
        return;
    }


    setCurrentUser(null);

    updateUserMenu();


    alert(
        "Вы вышли из аккаунта."
    );

}


/* =========================================================
   USER MENU
   ========================================================= */


function updateUserMenu() {

    updateSideMenuCreateButton();

    const menu = document.getElementById("userMenu");

    if (!menu) return;

    const user = getCurrentUser();

    if (!user) {

        menu.innerHTML = `
            <button
                class="btn btn-primary"
                onclick="openAuthModal()"
            >
                Войти
            </button>
        `;

        return;
    }

    const profiles = getProfiles();

    const existingProfile = profiles.find(
        profile =>
            Number(profile.userId) === Number(user.id)
    );

    menu.innerHTML = `

        <div style="
            display:flex;
            align-items:center;
            gap:8px;
        ">

            <button
                class="btn btn-primary"
                onclick="${
                    existingProfile
                        ? `openEditProfile(${existingProfile.id})`
                        : "openCreateModal()"
                }"
            >
                ${
                    existingProfile
                        ? "✏️ Редактировать анкету"
                        : "+ Создать анкету"
                }
            </button>

            <button
                class="btn btn-light"
                onclick="openMyProfile()"
                title="Мои анкеты"
            >
                👤 ${escapeHTML(user.username)}
            </button>

            <button
                class="btn btn-light"
                onclick="logout()"
                title="Выйти"
            >
                Выйти
            </button>

        </div>

    `;
}





/* =========================================================
   RENDER PROFILES
   ========================================================= */

function renderProfiles() {

    const profiles =
        getProfiles();


    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const categoryFilter =
        document.getElementById(
            "categoryFilter"
        );


    const cityFilter =
        document.getElementById(
            "cityFilter"
        );


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    const category =
        categoryFilter
            ? categoryFilter.value
            : "";


    const city =
        cityFilter
            ? cityFilter.value
                .toLowerCase()
                .trim()
            : "";


    const filtered =
        profiles.filter(
            profile => {

                const skills =
                    Array.isArray(profile.skills)
                        ? profile.skills
                        : [];


                const searchText = (

                    (profile.name || "") +
                    " " +
                    (profile.profession || "") +
                    " " +
                    (profile.category || "") +
                    " " +
                    (profile.city || "") +
                    " " +
                    (profile.description || "") +
                    " " +
                    skills.join(" ")

                ).toLowerCase();


                const matchesSearch =
                    !search ||
                    searchText.includes(search);


                const matchesCategory =
                    !category ||
                    profile.category === category;


                const matchesCity =
                    !city ||
                    (profile.city || "")
                        .toLowerCase()
                        .includes(city);


                return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesCity
                );

            }
        );


    const cards =
        document.getElementById(
            "cards"
        );


    const empty =
        document.getElementById(
            "empty"
        );


    const counter =
        document.getElementById(
            "counter"
        );


    if (!cards) {
        return;
    }


    cards.innerHTML = "";


    if (counter) {

        counter.textContent =
            `${filtered.length} ${
                getWord(
                    filtered.length,
                    "анкета",
                    "анкеты",
                    "анкет"
                )
            }`;

    }


    if (filtered.length === 0) {

        if (empty) {
            empty.style.display = "block";
        }

        return;

    }


    if (empty) {
        empty.style.display = "none";
    }


    filtered.forEach(
        profile => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "card";


            const image =
                profile.image ||
                "https://placehold.co/800x600?text=No+Photo";


            const skills =
                Array.isArray(profile.skills)
                    ? profile.skills
                    : [];


            const skillsHTML =
                skills
                    .slice(0, 4)
                    .map(
                        skill => `
                            <span class="skill">
                                ${escapeHTML(skill)}
                            </span>
                        `
                    )
                    .join("");


            const currentUser =
                getCurrentUser();


            const isOwner =
                currentUser &&
                profile.userId &&
                Number(profile.userId) ===
                    Number(currentUser.id);


            card.innerHTML = `

                <div class="card-photo">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(profile.name)}"
                        onerror="
                            this.src='https://placehold.co/800x600?text=No+Photo'
                        "
                    >

                    <div class="category-badge">
                        ${escapeHTML(profile.category)}
                    </div>

                </div>


                <div class="card-content">

                    <div class="card-name">
                        ${escapeHTML(profile.name)}
                    </div>


                    <div class="card-profession">
                        ${escapeHTML(profile.profession)}
                    </div>


                    <div class="card-location">
                        📍 ${escapeHTML(profile.city)}
                    </div>


                    <div class="card-description">
                        ${escapeHTML(profile.description)}
                    </div>


                    <div class="skills">
                        ${skillsHTML}
                    </div>


                    <div class="card-footer">

                        <button
                            class="btn btn-primary"
                            onclick="openProfile(${profile.id})"
                        >
                            Смотреть
                        </button>

                        
${
    isOwner
        ? `
            <button
                class="btn btn-light"
                onclick="openEditProfile(${profile.id})"
            >
                ✏️ Редактировать
            </button>

            <button
                class="btn btn-light"
                onclick="deleteProfile(${profile.id})"
            >
                🗑 Удалить
            </button>
        `
        : ""
}


                    </div>

                </div>

            `;


            cards.appendChild(card);

        }
    );

}


/* =========================================================
   OPEN PROFILE
   ========================================================= */

function openProfile(id) {

    const profiles =
        getProfiles();


    const profile =
        profiles.find(
            p =>
                Number(p.id) ===
                Number(id)
        );


    if (!profile) {

        alert(
            "Анкета не найдена."
        );

        return;

    }


    const image =
        profile.image ||
        "https://placehold.co/500x500?text=No+Photo";


    const skills =
        Array.isArray(profile.skills)
            ? profile.skills
            : [];


    const skillsHTML =
        skills
            .map(
                skill => `
                    <span class="skill">
                        ${escapeHTML(skill)}
                    </span>
                `
            )
            .join("");


    let contactButtons = "";


    /* TELEPHONE */

    if (profile.phone) {

        const phone =
            String(profile.phone)
                .replace(
                    /[^\d+]/g,
                    ""
                );


        contactButtons += `

            <a
                href="tel:${escapeHTML(phone)}"
            >
                📞 Позвонить
            </a>

        `;

    }


    /* TELEGRAM */

    if (profile.telegram) {

        let telegram =
            String(profile.telegram)
                .trim();


        if (
            !telegram.startsWith("http")
        ) {

            telegram =
                "https://t.me/" +
                telegram.replace(
                    "@",
                    ""
                );

        }


        contactButtons += `

            <a
                href="${escapeHTML(telegram)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ✈️ Telegram
            </a>

        `;

    }


    const experienceHTML =
        profile.experience
            ? `

                <div class="profile-section">

                    <h3>
                        Опыт работы
                    </h3>

                    <p>
                        ${escapeHTML(
                            profile.experience
                        )}
                    </p>

                </div>

            `
            : "";


    const priceHTML =
        profile.price
            ? `

                <div class="profile-section">

                    <h3>
                        Стоимость услуг
                    </h3>

                    <p>
                        ${escapeHTML(
                            profile.price
                        )}
                    </p>

                </div>

            `
            : "";


    const contactsHTML =
        contactButtons
            ? `

                <div class="contact-buttons">

                    ${contactButtons}

                </div>

            `
            : `

                <div
                    style="
                        margin-top:20px;
                        padding:15px;
                        background:#f5f6fa;
                        border-radius:10px;
                        color:#718096;
                        text-align:center;
                    "
                >
                    Контактные данные не указаны
                </div>

            `;


    const details =
        document.getElementById(
            "profileDetails"
        );


    if (!details) {
        return;
    }


    details.innerHTML = `

        <div class="profile-top">

            <img
                class="profile-image"
                src="${escapeHTML(image)}"
                alt="${escapeHTML(profile.name)}"
                onerror="
                    this.src='https://placehold.co/500x500?text=No+Photo'
                "
            >


            <div class="profile-info">

                <h2>
                    ${escapeHTML(profile.name)}
                </h2>


                <div class="profession">
                    ${escapeHTML(
                        profile.profession
                    )}
                </div>


                <div class="location">
                    📍 ${escapeHTML(profile.city)}
                </div>

            </div>

        </div>


        <div class="skills">
            ${skillsHTML}
        </div>


        <div class="profile-section">

            <h3>
                О себе
            </h3>

            <p>
                ${escapeHTML(
                    profile.description
                )}
            </p>

        </div>


        ${experienceHTML}

        ${priceHTML}

        ${contactsHTML}

    `;


    const modal =
        document.getElementById(
            "profileModal"
        );


    if (modal) {

        modal.classList.add(
            "active"
        );

        document.body.style.overflow =
            "hidden";

    }

}


/* =========================================================
   CLOSE PROFILE
   ========================================================= */

function closeProfileModal() {

    const modal =
        document.getElementById(
            "profileModal"
        );


    if (!modal) {
        return;
    }


    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}


/* =========================================================
   CREATE PROFILE MODAL
   ========================================================= */


function openCreateModal() {

    const user = getCurrentUser();

    if (!user) {
        openAuthModal();
        return;
    }

    const profiles = getProfiles();

    const existingProfile = profiles.find(
        profile =>
            Number(profile.userId) === Number(user.id)
    );

    if (existingProfile) {
        openEditProfile(existingProfile.id);
        return;
    }
    updateSideMenuCreateButton();
    editingProfileId = null;
    selectedImage = "";

    const form = document.getElementById("profileForm");
    if (form) form.reset();

    document.getElementById("photoPreview").style.display = "none";

    document.querySelector("#createModal .modal-title").textContent =
        "Создать анкету";

    document.querySelector("#profileForm button[type='submit']").textContent =
        "Опубликовать анкету";

    document.getElementById("createModal").classList.add("active");
    document.body.style.overflow = "hidden";
}



function openEditProfile(id) {

    const user = getCurrentUser();

    if (!user) {
        openAuthModal();
        return;
    }

    const profiles = getProfiles();

    const profile = profiles.find(
        p => Number(p.id) === Number(id)
    );

    if (!profile) {
        alert("Анкета не найдена.");
        return;
    }

    if (Number(profile.userId) !== Number(user.id)) {
        alert("Вы можете редактировать только свою анкету.");
        return;
    }

    editingProfileId = profile.id;

    document.getElementById("name").value = profile.name || "";
    document.getElementById("profession").value = profile.profession || "";
    document.getElementById("category").value = profile.category || "";
    document.getElementById("city").value = profile.city || "";
    document.getElementById("description").value = profile.description || "";
    document.getElementById("skills").value =
        Array.isArray(profile.skills) ? profile.skills.join(", ") : "";
    document.getElementById("experience").value = profile.experience || "";
    document.getElementById("price").value = profile.price || "";
    document.getElementById("phone").value = profile.phone || "";
    document.getElementById("telegram").value = profile.telegram || "";

    selectedImage = profile.image || "";

    const preview = document.getElementById("photoPreview");

    if (selectedImage) {
        preview.src = selectedImage;
        preview.style.display = "block";
    } else {
        preview.src = "";
        preview.style.display = "none";
    }

    document.querySelector("#createModal .modal-title").textContent =
        "Редактировать анкету";

    document.querySelector("#profileForm button[type='submit']").textContent =
        "Сохранить изменения";

    document.getElementById("createModal").classList.add("active");

    document.body.style.overflow = "hidden";
}



function closeCreateModal() {

    const modal =
        document.getElementById(
            "createModal"
        );


    if (!modal) {
        return;
    }


    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}


/* =========================================================
   PHOTO UPLOAD
   ========================================================= */
let editingProfileId = null;
let selectedImage = "";


function previewPhoto(event) {

    const file =
        event.target.files[0];


    if (!file) {
        return;
    }


    if (!file.type.startsWith("image/")) {

        alert(
            "Пожалуйста, выберите изображение."
        );

        event.target.value = "";

        return;

    }


    if (
        file.size >
        5 * 1024 * 1024
    ) {

        alert(
            "Фотография слишком большая. Максимальный размер — 5 МБ."
        );

        event.target.value = "";

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function(event) {

            selectedImage =
                event.target.result;


            const preview =
                document.getElementById(
                    "photoPreview"
                );


            if (!preview) {
                return;
            }


            preview.src =
                selectedImage;


            preview.style.display =
                "block";

        };


    reader.readAsDataURL(file);

}


/* =========================================================
   CREATE PROFILE
   ========================================================= */

function createProfile(event) {

    event.preventDefault();

    const currentUser = getCurrentUser();

    if (!currentUser) {
        openAuthModal();
        return;
    }

    const profiles = getProfiles();

    // Проверяем существующую анкету аккаунта
    const existingProfile = profiles.find(
        p => Number(p.userId) === Number(currentUser.id)
    );

    // Если создаём новую анкету, но одна уже есть
    if (!editingProfileId && existingProfile) {
        alert("У вас уже есть анкета. Вы можете её редактировать.");
        openEditProfile(existingProfile.id);
        return;
    }

    // Если редактируем, проверяем владельца
    if (editingProfileId) {

        const profileToEdit = profiles.find(
            p => Number(p.id) === Number(editingProfileId)
        );

        if (
            !profileToEdit ||
            Number(profileToEdit.userId) !== Number(currentUser.id)
        ) {
            alert("Вы не можете редактировать эту анкету.");
            return;
        }
    }

    const name = document.getElementById("name").value.trim();
    const profession = document.getElementById("profession").value.trim();
    const category = document.getElementById("category").value;
    const city = document.getElementById("city").value.trim();
    const description = document.getElementById("description").value.trim();

    const skills = document.getElementById("skills").value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const experience = document.getElementById("experience").value.trim();
    const price = document.getElementById("price").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const telegram = document.getElementById("telegram").value.trim();

    if (!name || !profession || !category || !city || !description) {
        alert("Заполните все обязательные поля.");
        return;
    }

    const profileData = {
        userId: currentUser.id,
        name,
        profession,
        category,
        city,
        description,
        skills,
        experience,
        price,
        phone,
        telegram,
        image: selectedImage || "https://placehold.co/800x600?text=No+Photo"
    };

    if (editingProfileId) {

        // Обновляем существующую анкету
        const updatedProfiles = profiles.map(profile => {

            if (Number(profile.id) === Number(editingProfileId)) {
                return {
                    ...profile,
                    ...profileData
                };
            }

            return profile;
        });

        if (!saveProfiles(updatedProfiles)) return;

        alert("Анкета успешно обновлена!");

    } else {

        // Создаём новую анкету
        const newProfile = {
            id: Date.now(),
            ...profileData
        };

        profiles.unshift(newProfile);

        if (!saveProfiles(profiles)) return;

        alert("Анкета успешно опубликована!");
    }

    editingProfileId = null;
    selectedImage = "";

    const form = document.getElementById("profileForm");
    if (form) form.reset();

    const preview = document.getElementById("photoPreview");
    preview.src = "";
    preview.style.display = "none";

    document.getElementById("photoInput").value = "";

    document.querySelector("#createModal .modal-title").textContent =
        "Создать анкету";

    document.querySelector("#profileForm button[type='submit']").textContent =
        "Опубликовать анкету";

    closeCreateModal();

renderProfiles();

updateUserMenu();

    document.getElementById("profilesSection").scrollIntoView({
        behavior: "smooth"
    });
}



/* =========================================================
   DELETE PROFILE
   ========================================================= */

function deleteProfile(id) {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        alert(
            "Для удаления анкеты необходимо войти."
        );

        return;

    }


    const profiles =
        getProfiles();


    const profile =
        profiles.find(
            p =>
                Number(p.id) ===
                Number(id)
        );


    if (!profile) {

        alert(
            "Анкета не найдена."
        );

        return;

    }


    /*
       Проверяем владельца.
       Чужую анкету удалить нельзя.
    */

    if (
        !profile.userId ||
        Number(profile.userId) !==
            Number(currentUser.id)
    ) {

        alert(
            "Вы можете удалить только свою анкету."
        );

        return;

    }


    const confirmed =
        confirm(
            `Удалить анкету "${profile.name}"?`
        );


    if (!confirmed) {
        return;
    }


    const updated =
        profiles.filter(
            p =>
                Number(p.id) !==
                Number(id)
        );


    saveProfiles(
        updated
    );


    renderProfiles();
updateUserMenu();

    alert(
        "Анкета удалена."
    );

}


/* =========================================================
   MY PROFILE
   ========================================================= */

function openMyProfile() {

    const user =
        getCurrentUser();


    if (!user) {

        openAuthModal();

        return;

    }


    const profiles =
        getProfiles();


    const myProfiles =
        profiles.filter(
            profile =>
                profile.userId &&
                Number(profile.userId) ===
                    Number(user.id)
        );


    if (myProfiles.length === 0) {

        alert(
            "У вас пока нет опубликованных анкет."
        );

        openCreateModal();

        return;

    }


    openProfile(
        myProfiles[0].id
    );

}


/* =========================================================
   FILTERS
   ========================================================= */

function resetFilters() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const categoryFilter =
        document.getElementById(
            "categoryFilter"
        );


    const cityFilter =
        document.getElementById(
            "cityFilter"
        );


    if (searchInput) {
        searchInput.value = "";
    }


    if (categoryFilter) {
        categoryFilter.value = "";
    }


    if (cityFilter) {
        cityFilter.value = "";
    }


    renderProfiles();

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


function scrollToProfiles() {

    const section =
        document.getElementById(
            "profilesSection"
        );


    if (!section) {
        return;
    }


    section.scrollIntoView({

        behavior: "smooth"

    });

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    if (
        value === undefined ||
        value === null
    ) {

        return "";

    }


    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   WORD DECLENSION
   ========================================================= */

function getWord(
    number,
    one,
    few,
    many
) {

    const n =
        Math.abs(number) %
        100;


    const n1 =
        n % 10;


    if (
        n >= 11 &&
        n <= 19
    ) {

        return many;

    }


    if (n1 === 1) {

        return one;

    }


    if (
        n1 >= 2 &&
        n1 <= 4
    ) {

        return few;

    }


    return many;

}


/* =========================================================
   MODAL EVENTS
   ========================================================= */

function setupModalEvents() {

    const authModal =
        document.getElementById(
            "authModal"
        );


    const createModal =
        document.getElementById(
            "createModal"
        );


    const profileModal =
        document.getElementById(
            "profileModal"
        );


    if (authModal) {

        authModal.addEventListener(
            "click",
            function(event) {

                if (
                    event.target === this
                ) {

                    closeAuthModal();

                }

            }
        );

    }


    if (createModal) {

        createModal.addEventListener(
            "click",
            function(event) {

                if (
                    event.target === this
                ) {

                    closeCreateModal();

                }

            }
        );

    }


    if (profileModal) {

        profileModal.addEventListener(
            "click",
            function(event) {

                if (
                    event.target === this
                ) {

                    closeProfileModal();

                }

            }
        );

    }

}


/* =========================================================
   KEYBOARD
   ========================================================= */

function setupKeyboard() {

    document.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Escape"
            ) {
                closeInfoModal();
                closeAuthModal();

                closeCreateModal();

                closeProfileModal();

            }

        }
    );

}


/* =========================================================
   FORM EVENTS
   ========================================================= */

function setupForms() {

    const loginForm =
        document.getElementById(
            "loginForm"
        );


    const registerForm =
        document.getElementById(
            "registerForm"
        );


    const profileForm =
        document.getElementById(
            "profileForm"
        );


    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            loginUser
        );

    }


    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            registerUser
        );

    }


    if (profileForm) {

        profileForm.addEventListener(
            "submit",
            createProfile
        );

    }

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initProLink() {

    updateUserMenu();

    renderProfiles();

    setupModalEvents();

    setupKeyboard();

    setupForms();
    renderTopUsers();

}


if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initProLink
    );

} else {

    initProLink();

}

/* =========================================================
   MOBILE SIDE MENU
   ========================================================= */

function toggleSideMenu() {

    const menu =
        document.getElementById("sideMenu");

    const overlay =
        document.getElementById("sideOverlay");

    if (!menu || !overlay) {
        return;
    }

    const isOpen =
        menu.classList.contains("active");

    if (isOpen) {

        closeSideMenu();

    } else {

        menu.classList.add("active");

        overlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }

}


function closeSideMenu() {

    const menu =
        document.getElementById("sideMenu");

    const overlay =
        document.getElementById("sideOverlay");

    if (menu) {
        menu.classList.remove("active");
    }

    if (overlay) {
        overlay.classList.remove("active");
    }

    document.body.style.overflow = "";

}


function sideMenuAction(action) {

    closeSideMenu();

    setTimeout(() => {

        if (typeof action === "function") {
            action();
        }

    }, 300);

}

/* =========================================================
   INFO / ОБУЧЕНИЕ
   ========================================================= */

function openInfoModal() {

    const modal = document.getElementById("infoModal");

    if (!modal) return;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeInfoModal() {

    const modal = document.getElementById("infoModal");

    if (!modal) return;

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

/* =========================================================
   TOP 100 USERS
   ========================================================= */

function renderTopUsers() {

    const users = getUsers().slice(0, 100);

    const list = document.getElementById("topUsersList");
    const counter = document.getElementById("topUsersCounter");

    if (!list) return;

    if (counter) {
        counter.textContent = `${users.length} / 100`;
    }

    if (users.length === 0) {
        list.innerHTML = `
            <div class="top-users-empty">
                Пока нет зарегистрированных пользователей.
            </div>
        `;
        return;
    }

    const profiles = getProfiles();

    list.innerHTML = users.map((user, index) => {

        const profile = profiles.find(
            p => Number(p.userId) === Number(user.id)
        );

        return `
            <div class="top-user-card">

                <div class="top-user-number">
                    ${index + 1}
                </div>

                <div class="top-user-info">

                    <strong>
                        ${escapeHTML(user.username)}
                    </strong>

                    <span>
                        ${profile
                            ? escapeHTML(profile.profession)
                            : "Участник ProLink"
                        }
                    </span>

                </div>

                ${
                    profile
                        ? `
                            <button
                                class="btn btn-primary"
                                onclick="openProfile(${Number(profile.id)})"
                            >
                                Смотреть
                            </button>
                        `
                        : `
                            <span class="top-user-status">
                                Без анкеты
                            </span>
                        `
                }

            </div>
        `;

    }).join("");

}


function scrollToTopUsers() {

    const section = document.getElementById("topUsersSection");

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth"
    });

}


// Закрытие при нажатии на фон

document.addEventListener("DOMContentLoaded", function() {

    const infoModal = document.getElementById("infoModal");

    if (infoModal) {

        infoModal.addEventListener("click", function(event) {

            if (event.target === infoModal) {
                closeInfoModal();
            }

        });

    }

});


// Подписка ProfyGo PRO

function openSubscription() {
    document.getElementById("subscriptionModal").style.display = "flex";
}

function closeSubscription() {
    document.getElementById("subscriptionModal").style.display = "none";
}

function activateSubscription() {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        alert("Сначала войдите в свой аккаунт.");
        return;
    }

    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 30);

    const subscription = {
        active: true,
        price: 9.99,
        startDate: new Date().toISOString(),
        expirationDate: expirationDate.toISOString()
    };

    localStorage.setItem(
        "subscription_" + user.email,
        JSON.stringify(subscription)
    );

    document.getElementById("subscriptionMessage").textContent =
        "Подписка PRO активирована на 30 дней!";

    updateSubscriptionStatus();
}

function updateSubscriptionStatus() {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) return;

    const subscription = JSON.parse(
        localStorage.getItem("subscription_" + user.email)
    );

    if (!subscription) return;

    const expirationDate = new Date(subscription.expirationDate);

    if (expirationDate <= new Date()) {
        subscription.active = false;

        localStorage.setItem(
            "subscription_" + user.email,
            JSON.stringify(subscription)
        );

        return;
    }

    console.log("Подписка PRO активна до:", expirationDate.toLocaleDateString());
}

document.addEventListener("DOMContentLoaded", updateSubscriptionStatus);


// =====================================
// PRO SUBSCRIPTION — 30 DAYS
// =====================================

const PRO_PRICE = 9.99;
const PRO_DURATION = 30 * 24 * 60 * 60 * 1000;

function getCurrentProUser() {
    const currentUser = JSON.parse(
        localStorage.getItem("prolink_current_user") || "null"
    );

    if (!currentUser || !currentUser.id) {
        return null;
    }

    const users = JSON.parse(
        localStorage.getItem("prolink_users") || "[]"
    );

    return users.find(user => user.id === currentUser.id) || null;
}

function isProActive() {
    const user = getCurrentProUser();

    if (!user || !user.proExpiresAt) {
        return false;
    }

    return Date.now() < user.proExpiresAt;
}

function openSubscription() {
    const modal = document.getElementById("subscriptionModal");

    if (modal) {
        modal.classList.add("active");
    }
}

function closeSubscription() {
    const modal = document.getElementById("subscriptionModal");

    if (modal) {
        modal.classList.remove("active");
    }
}

function activateSubscription() {
    const user = getCurrentProUser();

    if (!user) {
        alert("Сначала войдите в аккаунт!");
        closeSubscription();

        if (typeof openAuthModal === "function") {
            openAuthModal();
        }

        return;
    }

    const users = JSON.parse(
        localStorage.getItem("prolink_users") || "[]"
    );

    const userIndex = users.findIndex(
        item => item.id === user.id
    );

    if (userIndex === -1) return;

    const currentExpiry = Math.max(
        Date.now(),
        Number(users[userIndex].proExpiresAt) || 0
    );

    users[userIndex].proExpiresAt = currentExpiry + PRO_DURATION;

    localStorage.setItem("prolink_users", JSON.stringify(users));

    closeSubscription();

    alert("Подписка PRO активирована на 30 дней!");

    updateSubscriptionStatus();
}

function updateSubscriptionStatus() {
    const button = document.querySelector(".subscribe-btn");

    if (button && isProActive()) {
        button.textContent = "PRO активен";
    }
}

