
// ==========================================
// LOKERHUB - DATABASE ENGINE
// Progress 2: Login, Register, Logout, Role
// ==========================================

const DB_KEYS = {
    USERS: 'lokerhub_users',
    JOBS: 'lokerhub_jobs',
    APPLICATIONS: 'lokerhub_applications',
    CURRENT_USER: 'lokerhub_current_user'
};

// ==========================================
// 1. DATA AWAL
// ==========================================

const INITIAL_USERS = [
    {
        id: 'u1',
        name: 'Super Admin',
        email: 'admin@lokerhub.id',
        password: '123',
        role: 'admin'
    },
    {
        id: 'u2',
        name: 'HRD TechNusantara',
        email: 'hr@technusantara.co.id',
        password: '123',
        role: 'company',
        companyName: 'PT Tech Nusantara Digital'
    },
    {
        id: 'u3',
        name: 'Rizky Pratama',
        email: 'dika@gmail.com',
        password: '123',
        role: 'applicant'
    }
];

const INITIAL_JOBS = [
    {
        id: 'j1',
        companyId: 'u2',
        companyName: 'PT Tech Nusantara Digital',
        title: 'Frontend Web Developer',
        location: 'Jakarta Selatan (Hybrid)',
        type: 'Full-time',
        salary: 'Rp 8.000.000 - Rp 12.000.000',
        postedAt: '2 hari lalu',
        highlights: [
            'Mengembangkan antarmuka web modern yang responsif',
            'Berkolaborasi dengan tim UI/UX dan Backend Engineer',
            'Tunjangan kesehatan, bonus kinerja, dan kerja hybrid'
        ],
        description: 'Kami mencari Frontend Web Developer yang bersemangat membangun produk digital berskala nasional.',
        requirements: 'Minimal pengalaman 1 tahun atau fresh graduate dengan portofolio web yang kuat.'
    },
    {
        id: 'j2',
        companyId: 'u2',
        companyName: 'PT Tech Nusantara Digital',
        title: 'UI/UX Designer',
        location: 'Remote (Indonesia)',
        type: 'Remote',
        salary: 'Rp 7.000.000 - Rp 10.500.000',
        postedAt: '3 hari lalu',
        highlights: [
            'Merancang wireframe, prototype, dan design system di Figma',
            'Melakukan user research untuk meningkatkan pengalaman pengguna',
            '100% Work From Anywhere dengan jam kerja fleksibel'
        ],
        description: 'Bertanggung jawab menciptakan desain produk yang intuitif, bersih, dan ramah pengguna.',
        requirements: 'Mahir menggunakan Figma dan memahami prinsip dasar UX serta responsive design.'
    },
    {
        id: 'j3',
        companyId: 'u2',
        companyName: 'PT Kreatif Media Bangsa',
        title: 'Social Media & Content Specialist',
        location: 'Bandung',
        type: 'Full-time',
        salary: 'Rp 5.000.000 - Rp 7.000.000',
        postedAt: '5 hari lalu',
        highlights: [
            'Mengelola konten harian Instagram, TikTok, dan LinkedIn',
            'Menganalisis performa engagement dan tren digital terbaru',
            'Lingkungan kerja kreatif dengan fasilitas studio lengkap'
        ],
        description: 'Membuat strategi konten kreatif yang relevan dengan audiens muda.',
        requirements: 'Kreatif, komunikatif, dan memiliki portofolio pengelolaan media sosial.'
    }
];

// ==========================================
// 2. DATABASE
// ==========================================

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function initDatabase() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
        saveData(DB_KEYS.USERS, INITIAL_USERS);
    }

    if (!localStorage.getItem(DB_KEYS.JOBS)) {
        saveData(DB_KEYS.JOBS, INITIAL_JOBS);
    }

    if (!localStorage.getItem(DB_KEYS.APPLICATIONS)) {
        saveData(DB_KEYS.APPLICATIONS, []);
    }
}

function getCurrentUser() {
    return JSON.parse(
        localStorage.getItem(DB_KEYS.CURRENT_USER)
    );
}

// ==========================================
// 3. HELPER
// ==========================================

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

function createID() {
    return 'u' + Date.now() + Math.random().toString(16).slice(2, 7);
}

function refreshIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ==========================================
// 4. MODAL LOGIN DAN REGISTRASI
// ==========================================

const authModal = document.getElementById('auth-modal');
const btnOpenLogin = document.getElementById('btn-open-login');
const btnCloseAuth = document.getElementById('btn-close-auth');

const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');

const formLogin = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');

const loginMessage = document.getElementById('login-message');
const registerMessage = document.getElementById('register-message');

function openAuthModal() {
    authModal.classList.remove('hidden');
    showLoginForm();
}

function closeAuthModal() {
    authModal.classList.add('hidden');
}

function showLoginForm() {
    formLogin.classList.remove('hidden');
    formRegister.classList.add('hidden');

    tabLogin.className =
        'py-2 rounded-lg bg-[#0D3880] text-white font-bold text-sm';

    tabRegister.className =
        'py-2 rounded-lg bg-slate-100 text-slate-600 font-bold text-sm';

    loginMessage.textContent = '';
}

function showRegisterForm() {
    formLogin.classList.add('hidden');
    formRegister.classList.remove('hidden');

    tabRegister.className =
        'py-2 rounded-lg bg-[#0D3880] text-white font-bold text-sm';

    tabLogin.className =
        'py-2 rounded-lg bg-slate-100 text-slate-600 font-bold text-sm';

    registerMessage.textContent = '';
}

btnOpenLogin.addEventListener('click', openAuthModal);
btnCloseAuth.addEventListener('click', closeAuthModal);

tabLogin.addEventListener('click', showLoginForm);
tabRegister.addEventListener('click', showRegisterForm);

authModal.addEventListener('click', function(event) {
    if (event.target === authModal) {
        closeAuthModal();
    }
});

// ==========================================
// 5. PILIHAN ROLE REGISTRASI
// ==========================================

const registerRole = document.getElementById('register-role');
const companyNameField = document.getElementById('company-name-field');
const registerCompany = document.getElementById('register-company');

registerRole.addEventListener('change', function() {
    if (registerRole.value === 'company') {
        companyNameField.classList.remove('hidden');
        registerCompany.required = true;
    } else {
        companyNameField.classList.add('hidden');
        registerCompany.required = false;
        registerCompany.value = '';
    }
});

// ==========================================
// 6. LOGIN
// ==========================================

formLogin.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('login-email')
        .value.trim().toLowerCase();

    const password = document.getElementById('login-password').value;

    const users = getData(DB_KEYS.USERS);

    const user = users.find(account =>
        account.email.toLowerCase() === email &&
        account.password === password
    );

    if (!user) {
        loginMessage.textContent =
            'Email atau password yang kamu masukkan salah!';
        return;
    }

    // Jangan menyimpan password di sesi pengguna
    const sessionUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName || ''
    };

    localStorage.setItem(
        DB_KEYS.CURRENT_USER,
        JSON.stringify(sessionUser)
    );

    closeAuthModal();
    formLogin.reset();

    renderNavigation();

    alert('Login berhasil! Selamat datang, ' + user.name + '.');
});

// ==========================================
// 7. REGISTRASI
// ==========================================

formRegister.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('register-name')
        .value.trim();

    const email = document.getElementById('register-email')
        .value.trim().toLowerCase();

    const password = document.getElementById('register-password').value;

    const role = registerRole.value;

    const companyName = registerCompany.value.trim();

    const users = getData(DB_KEYS.USERS);

    if (users.some(user => user.email.toLowerCase() === email)) {
        registerMessage.textContent =
            'Email sudah terdaftar. Gunakan email lain.';
        return;
    }

    if (role === 'company' && !companyName) {
        registerMessage.textContent =
            'Nama perusahaan wajib diisi.';
        return;
    }

    const newUser = {
        id: createID(),
        name: name,
        email: email,
        password: password,
        role: role,
        ...(role === 'company' ? { companyName: companyName } : {})
    };

    users.push(newUser);

    saveData(DB_KEYS.USERS, users);

    // Otomatis login setelah registrasi
    const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        companyName: newUser.companyName || ''
    };

    localStorage.setItem(
        DB_KEYS.CURRENT_USER,
        JSON.stringify(sessionUser)
    );

    formRegister.reset();

    companyNameField.classList.add('hidden');
    registerCompany.required = false;

    closeAuthModal();
    renderNavigation();

    alert('Registrasi berhasil! Selamat datang di LokerHub.');
});

// ==========================================
// 8. LOGOUT
// ==========================================

function logout() {
    localStorage.removeItem(DB_KEYS.CURRENT_USER);

    renderNavigation();

    alert('Kamu berhasil logout. Sampai jumpa!');
}

// ==========================================
// 9. NAVIGASI BERDASARKAN ROLE
// ==========================================

function renderNavigation() {
    const navLinks = document.getElementById('nav-links');
    const authSection = document.getElementById('auth-section');

    const user = getCurrentUser();

    let menu = `
        <a href="#hero-banner"
           class="text-[#0D3880] border-b-2 border-[#0D3880] py-5">
           Cari Lowongan
        </a>
    `;

    if (user) {
        if (user.role === 'applicant') {
            menu += `
                <a href="#main-container" class="hover:text-[#0D3880] py-5">
                    Lamaran Saya
                </a>
            `;
        } else if (user.role === 'company') {
            menu += `
                <a href="#main-container" class="hover:text-[#0D3880] py-5">
                    Dashboard Perusahaan
                </a>
            `;
        } else if (user.role === 'admin') {
            menu += `
                <a href="#main-container" class="hover:text-[#0D3880] py-5">
                    Dashboard Admin
                </a>
            `;
        }
    }

    navLinks.innerHTML = menu;

    if (!user) {
        authSection.innerHTML = `
            <button id="btn-open-login"
                class="flex items-center space-x-2 text-sm font-bold text-[#0D3880] border border-[#0D3880] px-4 py-2 rounded-lg hover:bg-blue-50 transition">
                <i data-lucide="user" class="w-4 h-4"></i>
                <span>Masuk / Daftar</span>
            </button>
        `;

        document.getElementById('btn-open-login')
            .addEventListener('click', openAuthModal);

    } else {
        const roleNames = {
            admin: 'Administrator',
            company: 'Perusahaan',
            applicant: 'Pencari Kerja'
        };

        authSection.innerHTML = `
            <div class="hidden sm:block text-right">
                <p class="text-sm font-bold text-[#0D3880]">
                    ${escapeHTML(user.name)}
                </p>
                <p class="text-xs text-slate-500">
                    ${roleNames[user.role] || 'Pengguna'}
                </p>
            </div>

            <button id="btn-logout"
                class="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition">
                Keluar
            </button>
        `;

        document.getElementById('btn-logout')
            .addEventListener('click', logout);
    }

    refreshIcons();
}

// ==========================================
// 10. MENAMPILKAN KARTU LOWONGAN
// ==========================================

function renderJobs() {
    const jobsData = getData(DB_KEYS.JOBS);

    const jobCountEl = document.getElementById('job-count');
    const jobListEl = document.getElementById('job-list');

    if (jobCountEl) {
        jobCountEl.textContent = jobsData.length;
    }

    if (!jobListEl) return;

    if (jobsData.length === 0) {
        jobListEl.innerHTML = `
            <div class="bg-white p-5 rounded-xl border border-slate-200">
                <p class="text-slate-500 text-sm">
                    Belum ada lowongan pekerjaan tersedia.
                </p>
            </div>
        `;
        return;
    }

    jobListEl.innerHTML = jobsData.map(job => `
        <div class="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#0D3880] shadow-sm transition cursor-pointer">

            <span class="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0D3880] mb-2">
                ${escapeHTML(job.type)}
            </span>

            <h3 class="text-base font-bold text-slate-900">
                ${escapeHTML(job.title)}
            </h3>

            <p class="text-sm text-slate-600 mt-0.5">
                ${escapeHTML(job.companyName)}
            </p>

            <div class="mt-3 space-y-1 text-xs text-slate-500">
                <p class="flex items-center gap-1.5">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                    ${escapeHTML(job.location)}
                </p>

                <p class="flex items-center gap-1.5 font-semibold text-slate-700">
                    <i data-lucide="banknote" class="w-3.5 h-3.5 text-emerald-600"></i>
                    ${escapeHTML(job.salary)}
                </p>
            </div>

            <p class="text-[11px] text-slate-400 mt-3 pt-2.5 border-t border-slate-100">
                Diposting ${escapeHTML(job.postedAt)}
            </p>
        </div>
    `).join('');

    refreshIcons();
}

// ==========================================
// 11. JALANKAN APLIKASI
// ==========================================

initDatabase();
renderNavigation();
renderJobs();
refreshIcons();
