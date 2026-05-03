// 1. Navegación Principal
const sections = document.querySelectorAll('.section');
const navBtns = document.querySelectorAll('.nav-btn');

function showSection(id) {
    sections.forEach(s => s.classList.remove('active'));
    navBtns.forEach(b => b.classList.remove('active-tab'));
    document.getElementById(id).classList.add('active');
    const btn = Array.from(navBtns).find(b => b.dataset.section === id);
    if(btn) btn.classList.add('active-tab');
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => showSection(btn.dataset.section));
});

// Logo vuelve a Inicio/Jugar
document.getElementById('logoBtn').addEventListener('click', () => showSection('jugar'));

// 2. Traducción
const translations = {
    es: {
        nav_play: "🎮 JUGAR", nav_chars: "👥 PERSONAJES", nav_controls: "🕹️ CONTROLES",
        nav_versions: "📜 VERSIONES", nav_social: "📱 SOCIAL",
        play_title: "Selección de Versión", play_desc: "Elige la versión que deseas jugar:",
        controls_title: "Controles Predeterminados", versions_title: "Historial de Versiones",
        set_title: "Configuración", tab_lang: "LENGUAJE", tab_perso: "PERSONALIZACION",
        tab_acc: "CUENTA", btn_guest: "Invitado"
    },
    en: {
        nav_play: "🎮 PLAY", nav_chars: "👥 CHARACTERS", nav_controls: "🕹️ CONTROLS",
        nav_versions: "📜 VERSIONS", nav_social: "📱 SOCIAL",
        play_title: "Version Selection", play_desc: "Choose the version you want to play:",
        controls_title: "Default Controls", versions_title: "Version History",
        set_title: "Settings", tab_lang: "LANGUAGE", tab_perso: "CUSTOMIZATION",
        tab_acc: "ACCOUNT", btn_guest: "Guest"
    }
};

document.getElementById('languageSelect').addEventListener('change', (e) => {
    const lang = e.target.value;
    const t = translations[lang];
    
    document.getElementById('lang-nav-play').innerText = t.nav_play;
    document.getElementById('lang-nav-chars').innerText = t.nav_chars;
    document.getElementById('lang-nav-controls').innerText = t.nav_controls;
    document.getElementById('lang-nav-versions').innerText = t.nav_versions;
    document.getElementById('lang-nav-social').innerText = t.nav_social;
    document.getElementById('lang-play-title').innerText = t.play_title;
    document.getElementById('lang-play-desc').innerText = t.play_desc;
    document.getElementById('lang-controls-title').innerText = t.controls_title;
    document.getElementById('lang-versions-title').innerText = t.versions_title;
    document.getElementById('lang-set-title').innerText = t.set_title;
    document.getElementById('lang-tab-lang').innerText = t.tab_lang;
    document.getElementById('lang-tab-perso').innerText = t.tab_perso;
    document.getElementById('lang-tab-acc').innerText = t.tab_acc;
    document.getElementById('lang-btn-guest').innerText = t.btn_guest;
});

// 3. Lógica del Menú de Configuración
const modal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const closeBtn = document.getElementById('closeSettings');

settingsBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; };

// Cambio de pestañas internas del menú
const winTabs = document.querySelectorAll('.win-tab');
const winSections = document.querySelectorAll('.win-section');

winTabs.forEach(tab => {
    tab.onclick = () => {
        winTabs.forEach(t => t.classList.remove('active'));
        winSections.forEach(s => s.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
    };
});

// 4. Personalización: Cambio de Color de Barra
const colorPicker = document.getElementById('navColorPicker');
const navbar = document.getElementById('navbar');

colorPicker.oninput = (e) => {
    navbar.style.background = e.target.value;
};

// 5. Botón de Jugar (Nueva pestaña)
document.getElementById('playBtnNewTab').onclick = () => {
    const url = document.getElementById('versionSelect').value;
    window.open(url, '_blank');
};

// --- DATOS DE PERSONAJES ---
const personajesData = [
    {
        id: "dani",
        nombre: "Dani",
        edad: "21 Millones de años / 19 años",
        img: "assets/img/Dani.png",
        historia: "Dani es una parte de un Dios llamado D, este aterrizó en la tierra creciendo para luego tener una guerra con su otra parte Dani.Exe, el destino de Dani será derrotarlo y darle paz al universo.",
        pasivas: [
            "<strong>Amplificador:</strong> Al transformarse, +10% a sus estadísticas",
            "<strong>Electricidad Estática:</strong> 30% de probabilidad de aturdir 1s al recibir golpe (CD 5s)",
            "<strong>🔴 Pasiva fija - Culpa:</strong> Si queda solo, -10% ataque y defensa (se quita al reunirse)."
        ],
        habilidades: [
            "<strong>1. Puño Trueno:</strong> Golpe con impulso (15–18 daño + stun corto)",
            "<strong>2. Esfera Trueno:</strong> Proyectil cargado (20 daño + stun leve)",
            "<strong>3. Electro-Carga:</strong> Dash potente (hasta 30 daño + stun corto)"
        ]
    },
    {
        id: "edgar",
        nombre: "Edgar",
        edad: "19 Años",
        img: "assets/img/Edgar.png",
        historia: "Edgar nació sin pelo ni boca; a pesar de no tenerla puede hablar. Eso hizo que recibiera bullying y se juntara en el club de fracasados para luego unirse a Dani y ser salvadores del universo.",
        pasivas: [
            "<strong>Desesperación:</strong> <30% vida → +15% daño y velocidad",
            "<strong>Alerta:</strong> Detecta enemigos cercanos brevemente (CD interno)",
            "<strong>🔴 Pasiva fija - Curativa:</strong> Al bajar de 10% vida → cura 20% (CD 25s)"
        ],
        habilidades: [
            "<strong>1. Ultra Puño:</strong> Golpe fuerte con empuje (25–35 daño, se auto-stunea breve)",
            "<strong>2. Bufanda Cortante:</strong> Combo de golpes (30–35 daño total)",
            "<strong>3. Puños de Fuego:</strong> Golpe cargado (20 daño + quemadura)"
        ]
    },
    {
        id: "jexsus",
        nombre: "Jexsus",
        edad: "20 años",
        img: "assets/img/Jexsus.png",
        historia: "Jexsus viene de otro planeta. La invasión de Dani.Exe lo obligó a escapar a la Tierra por un portal abandonando a su amigo William. Al llegar se unió al club de fracasados, siendo ahora un amigo fiel de Dani.",
        pasivas: [
            "<strong>Balas perforantes:</strong> Último cartucho hace +10% daño y atraviesa enemigos con sangrado",
            "<strong>Llamas Cortantes:</strong> 30% de quemar enemigo (también se quema levemente)",
            "<strong>🔴 Pasiva fija - Municiones:</strong> 60 balas con recarga automática/lenta"
        ],
        habilidades: [
            "<strong>--- MODO KATANA ---</strong>",
            "<strong>1. Katanazo:</strong> Ataque cercano (15 daño, menor CD si acierta)",
            "<strong>2. Katana Ígnea:</strong> Lanzamiento (20–25 daño + posible quemadura)",
            "<strong>--- MODO PISTOLA ---</strong>",
            "<strong>1. TriShot:</strong> 3 disparos (15 daño total + veneno leve)",
            "<strong>2. Metralleta:</strong> Ráfaga (20–25 daño + ralentiza)",
            "<strong>3. Cambio:</strong> Cambia entre Katana y Pistola"
        ]
    },
    {
        id: "samago",
        nombre: "Samago",
        edad: "19 años",
        img: "assets/img/Samago.png",
        historia: "Creció con un entrenador de fútbol. Tras su muerte, Samago quiso armar un equipo en el club de los fracasados para ganar una copa. Se unió a Dani, pero sigue soñando con ganar un mundial.",
        pasivas: [
            "<strong>Tanque:</strong> +15% defensa al moverse con balón",
            "<strong>Balón Regresivo:</strong> El balón vuelve tras 6s",
            "<strong>🔴 Pasiva fija - Fuerza de Messi:</strong> Golpes llenan barra. 50% → +10% daño / 100% → +20% daño + ralentiza"
        ],
        habilidades: [
            "<strong>1. Balonazos del Infierno:</strong> Ráfaga de disparos (32 daño total, ralentización)",
            "<strong>2. Tiro al Arco:</strong> Disparo (10–12 daño + stun corto, pierde balón)",
            "<strong>3. ¡PENAL!:</strong> Golpe definitivo (30–35 daño + ralentiza, requiere barra llena)"
        ]
    }
];

// --- RENDERIZAR CARTELES ---
const grid = document.getElementById('characters-grid');

personajesData.forEach(p => {
    const poster = document.createElement('div');
    poster.className = 'char-poster';
    poster.innerHTML = `<img src="${p.img}" alt="${p.nombre}" title="${p.nombre}">`;
    poster.onclick = () => openCharModal(p);
    grid.appendChild(poster);
});

// --- LÓGICA DEL MODAL DE PERSONAJES ---
const charModal = document.getElementById('charModal');
const closeCharModal = document.getElementById('closeCharModal');

function openCharModal(p) {
    document.getElementById('modalCharImg').src = p.img;
    document.getElementById('modalCharName').innerText = p.nombre;
    document.getElementById('modalCharAge').innerText = p.edad;
    document.getElementById('modalCharHistory').innerText = p.historia;

    // Llenar Pasivas
    const passList = document.getElementById('modalCharPassives');
    passList.innerHTML = "";
    p.pasivas.forEach(pas => {
        const li = document.createElement('li');
        li.innerHTML = pas;
        passList.appendChild(li);
    });

    // Llenar Habilidades
    const skillList = document.getElementById('modalCharSkills');
    skillList.innerHTML = "";
    p.habilidades.forEach(skill => {
        const li = document.createElement('li');
        li.innerHTML = skill;
        skillList.appendChild(li);
    });

    charModal.style.display = "flex";
}

closeCharModal.onclick = () => charModal.style.display = "none";

// Cerrar al hacer clic fuera
window.addEventListener('click', (e) => {
    if (e.target == charModal) charModal.style.display = "none";
});

// --- LÓGICA DE NAVEGACIÓN Y CONFIGURACIÓN ---
// (Aquí va el resto de tu código anterior de secciones y traducción)

// --- CONFIGURACIÓN Y PERSISTENCIA (COOKIES/LOCALSTORAGE) ---

const userSettings = {
    lang: 'es',
    navColor: '#8b0000',
    user: null,
    isLoggedIn: false
};

// Función para guardar todo
function saveToLocalStorage() {
    localStorage.setItem('daniWorldSettings', JSON.stringify(userSettings));
}

// Función para cargar al abrir la página
function loadSettings() {
    const saved = localStorage.getItem('daniWorldSettings');
    if (saved) {
        const data = JSON.parse(saved);
        
        // Aplicar Idioma
        userSettings.lang = data.lang;
        document.getElementById('languageSelect').value = data.lang;
        applyTranslation(data.lang); // Tu función de traducción

        // Aplicar Color
        userSettings.navColor = data.navColor;
        document.getElementById('navbar').style.background = data.navColor;
        document.getElementById('navColorPicker').value = data.navColor;

        // Aplicar Sesión
        if (data.isLoggedIn) {
            userSettings.user = data.user;
            userSettings.isLoggedIn = true;
            updateUIWithUser(data.user);
        }
    }
}

// --- SISTEMA DE PERSISTENCIA (COOKIES / LOCALSTORAGE) ---
// Esta función guarda los ajustes en la memoria del navegador
function guardarAjustes() {
    const ajustes = {
        lenguaje: document.getElementById('languageSelect').value,
        colorNav: document.getElementById('navColorPicker').value,
        usuario: localStorage.getItem('daniWorld_User') || null,
        isLoggedIn: localStorage.getItem('daniWorld_LoggedIn') === 'true'
    };
    localStorage.setItem('daniWorld_Settings', JSON.stringify(ajustes));
}

// Esta función carga los ajustes al abrir la página
function cargarAjustes() {
    const guardado = localStorage.getItem('daniWorld_Settings');
    if (guardado) {
        const data = JSON.parse(guardado);
        
        // Aplicar Idioma
        document.getElementById('languageSelect').value = data.lenguaje;
        if(typeof applyTranslation === 'function') applyTranslation(data.lenguaje);

        // Aplicar Color de Barra
        document.getElementById('navbar').style.background = data.colorNav;
        document.getElementById('navColorPicker').value = data.colorNav;

        // Aplicar Sesión de Usuario
        if (localStorage.getItem('daniWorld_LoggedIn') === 'true') {
            mostrarPerfilUsuario(localStorage.getItem('daniWorld_User'));
        }
    }
}

// --- LÓGICA DE CUENTAS ---

// 1. Invitado (Crea un usuario local con contraseña)
function loginGuest() {
    const user = document.getElementById('guestUser').value;
    const pass = document.getElementById('guestPass').value;

    if (user.trim() === "" || pass.trim() === "") {
        alert("Por favor, completa ambos campos.");
        return;
    }

    // Guardamos en LocalStorage (Simulando una base de datos)
    localStorage.setItem('daniWorld_User', user);
    localStorage.setItem('daniWorld_LoggedIn', 'true');
    
    guardarAjustes(); // Guardar el estado actual
    mostrarPerfilUsuario(user);
    alert("¡Cuenta de invitado creada!");
}

// 2. Google (Corregido para evitar errores si no hay ID)
function handleCredentialResponse(response) {
    try {
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        localStorage.setItem('daniWorld_User', payload.name);
        localStorage.setItem('daniWorld_LoggedIn', 'true');
        guardarAjustes();
        mostrarPerfilUsuario(payload.name);
    } catch (e) {
        console.error("Error al decodificar Google Login", e);
    }
}

function mostrarPerfilUsuario(nombre) {
    document.getElementById('loginOptions').style.display = 'none';
    document.getElementById('userProfile').style.display = 'block';
    document.getElementById('userNameDisplay').innerText = nombre;
}

function logout() {
    localStorage.removeItem('daniWorld_User');
    localStorage.setItem('daniWorld_LoggedIn', 'false');
    guardarAjustes();
    location.reload(); // Recargar para limpiar la interfaz
}

// Inicializar al cargar la página
window.onload = function() {
    cargarAjustes();

    // Solo inicializar Google si tienes un ID real para evitar el error 400
    if (typeof google !== 'undefined') {
        google.accounts.id.initialize({
            client_id: "PON_AQUI_TU_ID_REAL_SI_LO_TIENES", 
            callback: handleCredentialResponse
        });
        google.accounts.id.renderButton(
            document.getElementById("googleBtnContainer"),
            { theme: "outline", size: "large" }
        );
    }
};

// Escuchar cambios para guardar automáticamente
document.getElementById('navColorPicker').addEventListener('input', guardarAjustes);
document.getElementById('languageSelect').addEventListener('change', guardarAjustes);