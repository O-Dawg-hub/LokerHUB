    // ==========================================
    // LOKERHUB - FULL APPLICATION ENGINE
    // ==========================================

    const DB_KEYS = {
        USERS: 'lokerhub_users',
        JOBS: 'lokerhub_jobs',
        APPLICATIONS: 'lokerhub_applications',
        CURRENT_USER: 'lokerhub_current_user'
    };

    // ==========================================
    // 1. SEED DATA AWAL
    // ==========================================

    const INITIAL_USERS = [
        {
            id: 'u1',
            name: 'Admin',
            email: 'admin@lokerhub.id',
            password: '123',
            role: 'admin'
        },
        {
            id: 'u2',
            name: 'HRD Rusdi',
            email: 'hr.rusdi@jayabadi.co.id',
            password: '123',
            role: 'company',
            companyName: 'PT Orsted Jaya Abadi',
            verificationStatus: 'verified'
        },
        {
            id: 'u3',
            name: 'Muhammad Andika Prayoga',
            email: 'dika@gmail.com',
            password: '123',
            role: 'applicant'
        },
        {
            id: 'u4',
            name: 'Talent Kreatif Media',
            email: 'hr@kreatifmedia.id',
            password: '123',
            role: 'company',
            companyName: 'PT Kreatif Media Bangsa',
            verificationStatus: 'verified'
        },
        {
            id: 'u5',
            name: 'People Ops FinPay',
            email: 'careers@finpay.co.id',
            password: '123',
            role: 'company',
            companyName: 'PT FinPay Solusi Indonesia',
            verificationStatus: 'verified'
        },
        {
            id: 'u6',
            name: 'Muhammad Fauzi Adrian',
            email: 'fauzi.skibidi@gmail.com',
            password: '123',
            role: 'applicant'
        },
        {
            id: 'u7',
            name: 'Irham Zidni Maarif',
            email: 'irham.sudah.immo@gmail.com',
            password: '123',
            role: 'applicant'
        }
    ];

    const INITIAL_JOBS = [
        {
            id: 'j1',
            companyId: 'u2',
            companyName: 'PT Orsted Jaya Abadi',
            title: 'Frontend Web Developer',
            location: 'Jakarta Selatan (Hybrid)',
            type: 'Full-time',
            category: 'IT & Software',
            salary: 'Rp 8.000.000 - Rp 12.000.000',
            postedAt: '2 hari lalu',
            highlights: [
                'Mengembangkan antarmuka web modern yang responsif',
                'Berkolaborasi dengan tim UI/UX dan Backend Engineer',
                'Tunjangan kesehatan, bonus kinerja, dan kerja hybrid'
            ],
            description: 'Kami mencari Frontend Web Developer yang bersemangat membangun produk digital berskala nasional dengan performa tinggi dan aksesibilitas yang baik.',
            requirements: 'Minimal pengalaman 1 tahun atau fresh graduate dengan portofolio HTML, CSS/Tailwind, dan JavaScript/React yang kuat.'
        },
        {
            id: 'j2',
            companyId: 'u2',
            companyName: 'PT Orsted Jaya Abadi',
            title: 'UI/UX Designer',
            location: 'Remote (Indonesia)',
            type: 'Remote',
            category: 'Desain & Kreatif',
            salary: 'Rp 7.000.000 - Rp 10.500.000',
            postedAt: '3 hari lalu',
            highlights: [
                'Merancang wireframe, prototype, dan design system di Figma',
                'Melakukan user research untuk meningkatkan pengalaman pengguna',
                '100% Work From Anywhere dengan jam kerja fleksibel'
            ],
            description: 'Bertanggung jawab menciptakan desain produk web dan mobile yang intuitif, bersih, dan ramah pengguna.',
            requirements: 'Mahir menggunakan Figma, memahami prinsip dasar UX, usability testing, serta responsive design.'
        },
        {
            id: 'j3',
            companyId: 'u4',
            companyName: 'PT Kreatif Media Bangsa',
            title: 'Social Media & Content Specialist',
            location: 'Bandung',
            type: 'Full-time',
            category: 'Marketing & Konten',
            salary: 'Rp 5.000.000 - Rp 7.000.000',
            postedAt: '5 hari lalu',
            highlights: [
                'Mengelola konten harian Instagram, TikTok, dan LinkedIn',
                'Menganalisis performa engagement dan tren digital terbaru',
                'Lingkungan kerja kreatif dengan fasilitas studio lengkap'
            ],
            description: 'Membuat strategi konten kreatif yang relevan dengan audiens muda serta meningkatkan pertumbuhan organik brand.',
            requirements: 'Kreatif, komunikatif, terbiasa copywriting, dan memiliki portofolio pengelolaan media sosial.'
        },
        {
            id: 'j4',
            companyId: 'u5',
            companyName: 'PT FinPay Solusi Indonesia',
            title: 'Junior Financial Analyst',
            location: 'Jakarta Pusat',
            type: 'Full-time',
            category: 'Keuangan & Akuntansi',
            salary: 'Rp 6.500.000 - Rp 9.000.000',
            postedAt: '1 hari lalu',
            highlights: [
                'Menyusun laporan analisis keuangan bulanan & proyeksi arus kas',
                'BPJS lengkap, asuransi swasta, dan tunjangan makan',
                'Jalur karir terstruktur di industri FinTech'
            ],
            description: 'Membantu tim Finance dalam memantau kesehatan finansial perusahaan, rekonsiliasi transaksi, dan menyusun laporan bagi manajemen.',
            requirements: 'S1 Akuntansi/Keuangan/Manajemen, mahir Microsoft Excel / Google Sheets, teliti dan analitis.'
        },
        {
            id: 'j5',
            companyId: 'u2',
            companyName: 'PT Orsted Jaya Abadi',
            title: 'Backend Engineer Intern',
            location: 'Yogyakarta / Remote',
            type: 'Magang',
            category: 'IT & Software',
            salary: 'Rp 2.500.000 - Rp 3.500.000',
            postedAt: 'Baru saja',
            highlights: [
                'Mentoring langsung oleh Senior Engineer berpengalaman',
                'Terlibat dalam pengembangan REST API produksi',
                'Peluang besar menjadi karyawan tetap setelah lulus'
            ],
            description: 'Program magang intensif selama 3-6 bulan untuk mahasiswa tingkat akhir atau fresh graduate yang ingin mendalami arsitektur backend.',
            requirements: 'Memahami dasar Node.js/Python/Go, database SQL, dan konsep RESTful API.'
        },
        {
            id: 'j6',
            companyId: 'u4',
            companyName: 'PT Kreatif Media Bangsa',
            title: 'Business Development Associate',
            location: 'Surabaya',
            type: 'Full-time',
            category: 'Operasional & Bisnis',
            salary: 'Rp 6.000.000 - Rp 8.500.000 + Komisi',
            postedAt: '4 hari lalu',
            highlights: [
                'Komisi kompetitif tanpa batas atas setiap closing klien',
                'Tunjangan transportasi dan komunikasi bulanan',
                'Pelatihan negosiasi B2B profesional'
            ],
            description: 'Menjalin kemitraan strategis dengan klien korporat dan UMKM untuk memperluas jangkauan layanan agensi digital.',
            requirements: 'Memiliki kemampuan komunikasi dan presentasi yang baik, berorientasi pada target.'
        }
    ];

    const INITIAL_APPLICATIONS = [
        {
            id: 'app1',
            jobId: 'j1',
            applicantId: 'u3',
            applicantName: 'Muhammad Andika Prayoga',
            applicantEmail: 'dika@gmail.com',
            cvLink: 'https://linkedin.com/in/andika-prayoga-dev',
            note: 'Saya memiliki pengalaman 1.5 tahun membangun aplikasi web dengan Tailwind CSS dan JavaScript modern.',
            status: 'Diproses',
            appliedAt: '11 Des 2026'
        },
        {
            id: 'app2',
            jobId: 'j3',
            applicantId: 'u3',
            applicantName: 'Muhammad Andika Prayoga',
            applicantEmail: 'dika@gmail.com',
            cvLink: 'https://drive.google.com/file/d/cv-dika',
            note: 'Pernah mengelola akun komunitas kampus dengan pertumbuhan 12rb followers.',
            status: 'Menunggu',
            appliedAt: '12 Des 2026'
        },
        {
            id: 'app3',
            jobId: 'j1',
            applicantId: 'u6',
            applicantName: 'Muhammad Fauzi Adrian',
            applicantEmail: 'fauzi.skibidi@gmail.com',
            cvLink: 'https://github.com/fauzi.skibidi-dev',
            note: 'Terbiasa membangun UI responsif dan integrasi REST API. Siap bergabung segera.',
            status: 'Diterima',
            appliedAt: '10 Des 2026'
        },
        {
            id: 'app4',
            jobId: 'j2',
            applicantId: 'u7',
            applicantName: 'Irham Zidni Maarif',
            applicantEmail: 'irham.sudah.immo@gmail.com',
            cvLink: 'https://dribbble.com/irhamimmo',
            note: 'Melampirkan portofolio design system dan studi kasus redesign aplikasi e-commerce.',
            status: 'Menunggu',
            appliedAt: '12 Des 2026'
        }
    ];

    // ==========================================
    // 2. STATE APLIKASI
    // ==========================================

    const appState = {
        activeView: 'jobs', // 'jobs' | 'my-applications' | 'company-dashboard' | 'admin-dashboard'
        selectedJobId: null,
        filters: {
            keyword: '',
            location: '',
            type: 'all',
            category: 'all'
        },
        companyApplicantFilterJobId: 'all',
        adminActiveTab: 'users' // 'users' | 'jobs' | 'applications'
    };

    // ==========================================
    // 3. DATABASE & MIGRASI
    // ==========================================

    function getData(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch {
            return [];
        }
    }

    function saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_USER));
        } catch {
            return null;
        }
    }

    // ==========================================
    // SISTEM VERIFIKASI PERUSAHAAN
    // ==========================================

    function getCompanyVerificationStatus(user) {
        if (!user || user.role !== 'company') {
            return 'verified';
        }

        const savedUser = getData(DB_KEYS.USERS)
            .find(item => item.id === user.id);

        return savedUser?.verificationStatus || 'verified';
    }

    function getCompanyVerificationBadge(status) {
        const badges = {
            pending: `
                <span class="inline-flex items-center px-2.5 py-1 rounded-full
                text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    Menunggu Verifikasi
                </span>
            `,

            verified: `
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full
                text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200"
                title="Perusahaan telah diverifikasi oleh admin LokerHub">
                    <i data-lucide="badge-check" class="w-3.5 h-3.5"></i>
                    Verified LokerHub
                </span>
            `,

            rejected: `
                <span class="inline-flex items-center px-2.5 py-1 rounded-full
                text-xs font-bold bg-red-50 text-red-700 border border-red-200">
                    Ditolak
                </span>
            `
        };

        return badges[status] || badges.pending;
    }

    function initDatabase() {
        if (!localStorage.getItem(DB_KEYS.USERS)) {
            saveData(DB_KEYS.USERS, INITIAL_USERS);
        } else {
            // Migrasi akun perusahaan lama menjadi verified
            const existingUsers = getData(DB_KEYS.USERS);
            let usersUpdated = false;

            const migratedUsers = existingUsers.map(user => {
                if (user.role === 'company' && !user.verificationStatus) {
                    usersUpdated = true;
                    return {
                        ...user,
                        verificationStatus: 'verified'
                    };
                }
                return user;
            });

            if (usersUpdated) {
                saveData(DB_KEYS.USERS, migratedUsers);
            }
        }

        if (!localStorage.getItem(DB_KEYS.JOBS)) {
            saveData(DB_KEYS.JOBS, INITIAL_JOBS);
        } else {
            // Migrasi ringan jika data lama belum memiliki field category
            const existingJobs = getData(DB_KEYS.JOBS);
            let updated = false;

            const normalizedJobs = existingJobs.map(job => {
                if (!job.category) {
                    updated = true;
                    return { ...job, category: 'IT & Software' };
                }
                return job;
            });

            if (updated) saveData(DB_KEYS.JOBS, normalizedJobs);
        }

        if (!localStorage.getItem(DB_KEYS.APPLICATIONS)) {
            saveData(DB_KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
        }
    }

    function resetDemoDatabase() {
        saveData(DB_KEYS.USERS, INITIAL_USERS);
        saveData(DB_KEYS.JOBS, INITIAL_JOBS);
        saveData(DB_KEYS.APPLICATIONS, INITIAL_APPLICATIONS);
        localStorage.removeItem(DB_KEYS.CURRENT_USER);

        appState.selectedJobId = INITIAL_JOBS[0]?.id || null;
        appState.filters = { keyword: '', location: '', type: 'all', category: 'all' };
        document.getElementById('search-keyword').value = '';
        document.getElementById('search-location').value = '';
        document.getElementById('filter-category').value = 'all';
        updateTypeFilterButtons();

        switchView('jobs');
        renderNavigation();
        showToast('Data demo berhasil direset ke kondisi awal.', 'info');
    }

    // ==========================================
    // 4. HELPER UTILITIES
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

    function sanitizeUrl(url) {
        const trimmed = String(url ?? '').trim();
        if (!trimmed) return '#';
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return 'https://' + trimmed;
    }

    function createID(prefix = 'id') {
        return prefix + Date.now() + Math.random().toString(16).slice(2, 6);
    }

    function formatDateToday() {
        return new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    }

    function refreshIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const styles = {
            success: 'bg-emerald-600 text-white',
            error: 'bg-red-600 text-white',
            info: 'bg-[#0D3880] text-white'
        };

        const toast = document.createElement('div');
        toast.className = `${styles[type] || styles.info} px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center justify-between gap-3 pointer-events-auto transition-all duration-300`;
        toast.innerHTML = `
            <span>${escapeHTML(message)}</span>
            <button aria-label="Tutup notifikasi" class="text-white/80 hover:text-white font-bold text-lg leading-none cursor-pointer">&times;</button>
        `;

        toast.querySelector('button').addEventListener('click', () => toast.remove());
        container.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 3500);
    }

    function getStatusBadge(status) {
        const map = {
            'Menunggu': 'bg-amber-50 text-amber-700 border-amber-200',
            'Diproses': 'bg-blue-50 text-[#0D3880] border-blue-200',
            'Diterima': 'bg-emerald-50 text-emerald-700 border-emerald-200',
            'Ditolak': 'bg-red-50 text-red-700 border-red-200'
        };
        const cls = map[status] || 'bg-slate-100 text-slate-600 border-slate-200';
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${cls}">${escapeHTML(status)}</span>`;
    }

    // ==========================================
    // 5. ROUTING & NAVIGASI VIEW
    // ==========================================

    function switchView(viewName) {
        const user = getCurrentUser();

        if (viewName === 'my-applications' && (!user || user.role !== 'applicant')) {
            viewName = 'jobs';
        }
        if (viewName === 'company-dashboard' && (!user || user.role !== 'company')) {
            viewName = 'jobs';
        }
        if (viewName === 'admin-dashboard' && (!user || user.role !== 'admin')) {
            viewName = 'jobs';
        }

        appState.activeView = viewName;

        const views = {
            'jobs': document.getElementById('view-jobs'),
            'my-applications': document.getElementById('view-my-applications'),
            'company-dashboard': document.getElementById('view-company-dashboard'),
            'admin-dashboard': document.getElementById('view-admin-dashboard')
        };

        Object.entries(views).forEach(([name, el]) => {
            if (!el) return;
            if (name === viewName) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });

        if (viewName === 'jobs') {
            renderJobs();
        } else if (viewName === 'my-applications') {
            renderApplicantApplications();
        } else if (viewName === 'company-dashboard') {
            renderCompanyDashboard();
        } else if (viewName === 'admin-dashboard') {
            renderAdminDashboard();
        }

        renderNavigation();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderNavigation() {
        const navLinks = document.getElementById('nav-links');
        const mobileNavStrip = document.getElementById('mobile-nav-strip');
        const authSection = document.getElementById('auth-section');
        const user = getCurrentUser();

        const navItems = [
            { id: 'jobs', label: 'Cari Lowongan' }
        ];

        if (user) {
            if (user.role === 'applicant') {
                navItems.push({ id: 'my-applications', label: 'Lamaran Saya' });
            } else if (user.role === 'company') {
                navItems.push({ id: 'company-dashboard', label: 'Dashboard Perusahaan' });
            } else if (user.role === 'admin') {
                navItems.push({ id: 'admin-dashboard', label: 'Dashboard Admin' });
            }
        }

        navLinks.innerHTML = navItems.map(item => {
            const isActive = appState.activeView === item.id;
            const cls = isActive
                ? 'text-[#0D3880] border-b-2 border-[#0D3880] py-5 cursor-pointer'
                : 'text-slate-600 hover:text-[#0D3880] py-5 cursor-pointer';
            return `<button data-nav="${item.id}" class="${cls}">${escapeHTML(item.label)}</button>`;
        }).join('');

        if (navItems.length > 1) {
            mobileNavStrip.classList.remove('hidden');
            mobileNavStrip.innerHTML = navItems.map(item => {
                const isActive = appState.activeView === item.id;
                const cls = isActive
                    ? 'text-[#0D3880] font-bold border-b-2 border-[#0D3880] pb-1 whitespace-nowrap'
                    : 'text-slate-500 pb-1 whitespace-nowrap';
                return `<button data-nav="${item.id}" class="${cls}">${escapeHTML(item.label)}</button>`;
            }).join('');
        } else {
            mobileNavStrip.classList.add('hidden');
            mobileNavStrip.innerHTML = '';
        }

        document.querySelectorAll('[data-nav]').forEach(btn => {
            btn.addEventListener('click', () => switchView(btn.dataset.nav));
        });

        if (!user) {
            authSection.innerHTML = `
                <button id="btn-open-login"
                    class="flex items-center space-x-2 text-sm font-bold text-[#0D3880] border border-[#0D3880] px-4 py-2 rounded-lg hover:bg-blue-50 transition cursor-pointer">
                    <i data-lucide="user" class="w-4 h-4"></i>
                    <span>Masuk / Daftar</span>
                </button>
            `;
            document.getElementById('btn-open-login').addEventListener('click', openAuthModal);
        } else {
            const roleNames = {
                admin: 'Administrator',
                company: user.companyName || 'Perusahaan',
                applicant: 'Pencari Kerja'
            };

            authSection.innerHTML = `
                <div class="hidden sm:block text-right">
                    <p class="text-sm font-bold text-[#0D3880]">${escapeHTML(user.name)}</p>
                    <p class="text-xs text-slate-500">${escapeHTML(roleNames[user.role] || 'Pengguna')}</p>
                </div>
                <button id="btn-logout"
                    class="bg-red-50 text-red-600 border border-red-200 px-3.5 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition cursor-pointer">
                    Keluar
                </button>
            `;
            document.getElementById('btn-logout').addEventListener('click', logout);
        }

        refreshIcons();
    }

    // ==========================================
    // 6. AUTENTIKASI (LOGIN, REGISTER, DEMO 1-KLIK, LOGOUT)
    // ==========================================

    const authModal = document.getElementById('auth-modal');
    const btnCloseAuth = document.getElementById('btn-close-auth');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const loginMessage = document.getElementById('login-message');
    const registerMessage = document.getElementById('register-message');
    const registerRole = document.getElementById('register-role');
    const companyNameField = document.getElementById('company-name-field');
    const registerCompany = document.getElementById('register-company');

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
        tabLogin.className = 'py-2 rounded-lg bg-[#0D3880] text-white font-bold text-sm cursor-pointer';
        tabRegister.className = 'py-2 rounded-lg bg-slate-100 text-slate-600 font-bold text-sm cursor-pointer';
        loginMessage.textContent = '';
    }

    function showRegisterForm() {
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        tabRegister.className = 'py-2 rounded-lg bg-[#0D3880] text-white font-bold text-sm cursor-pointer';
        tabLogin.className = 'py-2 rounded-lg bg-slate-100 text-slate-600 font-bold text-sm cursor-pointer';
        registerMessage.textContent = '';
    }

    function completeUserSession(user) {
        const sessionUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            companyName: user.companyName || ''
        };
        localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
        closeAuthModal();
        formLogin.reset();
        formRegister.reset();

        if (user.role === 'company') {
            switchView('company-dashboard');
        } else if (user.role === 'admin') {
            switchView('admin-dashboard');
        } else {
            switchView('jobs');
        }
        showToast(`Selamat datang, ${user.name}!`, 'success');
    }

    btnCloseAuth.addEventListener('click', closeAuthModal);
    tabLogin.addEventListener('click', showLoginForm);
    tabRegister.addEventListener('click', showRegisterForm);

    authModal.addEventListener('click', event => {
        if (event.target === authModal) closeAuthModal();
    });

    registerRole.addEventListener('change', () => {
        if (registerRole.value === 'company') {
            companyNameField.classList.remove('hidden');
            registerCompany.required = true;
        } else {
            companyNameField.classList.add('hidden');
            registerCompany.required = false;
            registerCompany.value = '';
        }
    });

    formLogin.addEventListener('submit', event => {
        event.preventDefault();
        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const password = document.getElementById('login-password').value;
        const users = getData(DB_KEYS.USERS);

        const user = users.find(acc => acc.email.toLowerCase() === email && acc.password === password);
        if (!user) {
            loginMessage.textContent = 'Email atau password yang kamu masukkan salah!';
            return;
        }
        completeUserSession(user);
    });

    // Login 1-Klik Akun Demo
    document.querySelectorAll('.btn-demo-login').forEach(btn => {
        btn.addEventListener('click', () => {
            const email = btn.dataset.demoEmail;
            const users = getData(DB_KEYS.USERS);
            const demoUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (!demoUser) {
                showToast('Akun demo tidak ditemukan. Coba Reset Data Demo.', 'error');
                return;
            }
            completeUserSession(demoUser);
        });
    });

    formRegister.addEventListener('submit', event => {
        event.preventDefault();

        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim().toLowerCase();
        const password = document.getElementById('register-password').value;
        const role = registerRole.value;
        const companyName = registerCompany.value.trim();

        const users = getData(DB_KEYS.USERS);

        if (users.some(u => u.email.toLowerCase() === email)) {
            registerMessage.textContent = 'Email sudah terdaftar. Gunakan email lain.';
            return;
        }

        if (role === 'company' && !companyName) {
            registerMessage.textContent = 'Nama perusahaan wajib diisi.';
            return;
        }

        const newUser = {
            id: createID('u'),
            name,
            email,
            password,
            role,

            ...(role === 'company'
                ? {
                    companyName,
                    verificationStatus: 'pending'
                }
                : {})
        };

        users.push(newUser);
        saveData(DB_KEYS.USERS, users);

        companyNameField.classList.add('hidden');
        registerCompany.required = false;

        completeUserSession(newUser);
    });

    function logout() {
        localStorage.removeItem(DB_KEYS.CURRENT_USER);
        switchView('jobs');
        showToast('Kamu berhasil logout.', 'info');
    }

    // ==========================================
    // 7. PORTAL LOWONGAN, FILTER & SPLIT-SCREEN
    // ==========================================

    function getFilteredJobs() {
        const jobs = getData(DB_KEYS.JOBS);
        const { keyword, location, type, category } = appState.filters;
        const kw = keyword.trim().toLowerCase();
        const loc = location.trim().toLowerCase();

        return jobs.filter(job => {
            const matchKeyword = !kw ||
                job.title.toLowerCase().includes(kw) ||
                job.companyName.toLowerCase().includes(kw) ||
                (job.description || '').toLowerCase().includes(kw) ||
                (job.category || '').toLowerCase().includes(kw);

            const matchLocation = !loc ||
                job.location.toLowerCase().includes(loc);

            const matchType = type === 'all' || job.type === type;
            const matchCategory = category === 'all' || job.category === category;

            return matchKeyword && matchLocation && matchType && matchCategory;
        });
    }

    function updateTypeFilterButtons() {
        document.querySelectorAll('.filter-type-btn').forEach(btn => {
            const isActive = btn.dataset.type === appState.filters.type;
            btn.className = isActive
                ? 'filter-type-btn bg-[#0D3880] text-white px-3 py-1.5 rounded-full cursor-pointer transition'
                : 'filter-type-btn bg-white border border-slate-300 px-3 py-1.5 rounded-full text-slate-700 hover:border-[#0D3880] cursor-pointer transition';
        });
    }

    function renderJobs() {
        const filteredJobs = getFilteredJobs();
        const jobCountEl = document.getElementById('job-count');
        const jobListEl = document.getElementById('job-list');
        const detailPanel = document.getElementById('job-detail-panel');

        if (jobCountEl) jobCountEl.textContent = filteredJobs.length;
        if (!jobListEl) return;

        if (filteredJobs.length === 0) {
            appState.selectedJobId = null;
            jobListEl.innerHTML = `
                <div class="bg-white p-8 rounded-xl border border-slate-200 text-center">
                    <i data-lucide="search-x" class="w-8 h-8 text-slate-400 mx-auto mb-2"></i>
                    <p class="text-slate-700 font-semibold text-sm">Tidak ada lowongan yang sesuai filter.</p>
                    <p class="text-slate-400 text-xs mt-1">Coba ubah kata kunci, lokasi, atau kategori.</p>
                    <button id="btn-clear-filters" class="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer">
                        Reset Filter
                    </button>
                </div>
            `;
            if (detailPanel) {
                detailPanel.innerHTML = `
                    <div class="flex flex-col items-center justify-center text-center text-slate-400 mt-24">
                        <i data-lucide="briefcase" class="w-10 h-10 mb-2"></i>
                        <p class="text-sm">Tidak ada lowongan untuk ditampilkan.</p>
                    </div>
                `;
            }
            const clearBtn = document.getElementById('btn-clear-filters');
            if (clearBtn) {
                clearBtn.addEventListener('click', () => {
                    appState.filters = { keyword: '', location: '', type: 'all', category: 'all' };
                    document.getElementById('search-keyword').value = '';
                    document.getElementById('search-location').value = '';
                    document.getElementById('filter-category').value = 'all';
                    updateTypeFilterButtons();
                    renderJobs();
                });
            }
            refreshIcons();
            return;
        }

        // Pastikan ada lowongan terpilih secara default di desktop
        if (!appState.selectedJobId || !filteredJobs.some(j => j.id === appState.selectedJobId)) {
            appState.selectedJobId = filteredJobs[0].id;
        }

        const currentUser = getCurrentUser();
        const applications = getData(DB_KEYS.APPLICATIONS);
        const users = getData(DB_KEYS.USERS);
        
        jobListEl.innerHTML = filteredJobs.map(job => {
            const isSelected = job.id === appState.selectedJobId;
            const alreadyApplied = currentUser?.role === 'applicant' &&
                applications.some(a => a.jobId === job.id && a.applicantId === currentUser.id);

            const company = users.find(u => u.id === job.companyId);
            const isVerified = company?.verificationStatus === 'verified';

            return `
                <div data-job-id="${escapeHTML(job.id)}"
                     class="job-card bg-white p-5 rounded-xl border ${isSelected ? 'border-[#0D3880] ring-2 ring-blue-100' : 'border-slate-200 hover:border-[#0D3880]'} shadow-sm transition cursor-pointer">
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0D3880]">
                                ${escapeHTML(job.type)}
                            </span>
                            <span class="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                ${escapeHTML(job.category || 'Umum')}
                            </span>
                        </div>
                        ${alreadyApplied ? '<span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Sudah Dilamar</span>' : ''}
                    </div>

                    <h3 class="text-base font-bold text-slate-900">${escapeHTML(job.title)}</h3>
                    <div class="flex items-center gap-1.5 mt-0.5">
                        <p class="text-sm text-slate-600">${escapeHTML(job.companyName)}</p>
                            ${isVerified ? `
                                <span class="inline-flex items-center gap-0.5 text-blue-600"
                                title="Perusahaan Terverifikasi">
                            <i data-lucide="badge-check" class="w-4 h-4"></i>
                        </span>
                        ` : ''}
                    </div>
                    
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
            `;
        }).join('');

        document.querySelectorAll('.job-card').forEach(card => {
            card.addEventListener('click', () => {
                appState.selectedJobId = card.dataset.jobId;
                renderJobs();
                // Jika layar mobile (< 1024px), buka modal detail lowongan
                if (window.innerWidth < 1024) {
                    openMobileJobModal(card.dataset.jobId);
                }
            });
        });

        const selectedJob = filteredJobs.find(j => j.id === appState.selectedJobId);
        if (selectedJob && detailPanel) {
            detailPanel.innerHTML = buildJobDetailHTML(selectedJob);
            bindJobDetailActions(detailPanel, selectedJob);
        }

        refreshIcons();
    }

    function buildJobDetailHTML(job) {
        const currentUser = getCurrentUser();
        const applications = getData(DB_KEYS.APPLICATIONS);
        const existingApp = currentUser?.role === 'applicant'
            ? applications.find(a => a.jobId === job.id && a.applicantId === currentUser.id)
            : null;

        let actionHTML = '';
        if (existingApp) {
            actionHTML = `
                <div class="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-xl">
                    <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 shrink-0"></i>
                    <div class="text-sm">
                        <p class="font-bold text-emerald-800">Lamaran Terkirim (${escapeHTML(existingApp.status)})</p>
                        <p class="text-xs text-emerald-600">Dikirim pada ${escapeHTML(existingApp.appliedAt)}</p>
                    </div>
                </div>
            `;
        } else if (currentUser && currentUser.role !== 'applicant') {
            actionHTML = `
                <div class="text-xs text-slate-500 bg-slate-100 px-4 py-3 rounded-xl">
                    Kamu sedang login sebagai <strong>${escapeHTML(currentUser.role)}</strong>. Gunakan akun Pencari Kerja untuk melamar lowongan.
                </div>
            `;
        } else {
            actionHTML = `
                <button data-apply-job="${escapeHTML(job.id)}" class="btn-apply-now w-full sm:w-auto bg-[#E60278] hover:bg-[#c40266] text-white font-bold px-6 py-3 rounded-xl text-sm transition cursor-pointer flex items-center justify-center gap-2">
                    <i data-lucide="send" class="w-4 h-4"></i>
                    <span>Lamar Sekarang</span>
                </button>
            `;
        }

        const highlightsList = (job.highlights || []).map(item => `
            <li class="flex items-start gap-2 text-sm text-slate-700">
                <i data-lucide="check" class="w-4 h-4 text-[#E60278] shrink-0 mt-0.5"></i>
                <span>${escapeHTML(item)}</span>
            </li>
        `).join('');

        return `
            <div class="space-y-6">
                <div class="border-b border-slate-100 pb-5">
                    <div class="flex flex-wrap items-center gap-2 mb-3">
                        <span class="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0D3880]">${escapeHTML(job.type)}</span>
                        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">${escapeHTML(job.category || 'Umum')}</span>
                        <span class="text-xs text-slate-400 ml-auto">Diposting ${escapeHTML(job.postedAt)}</span>
                    </div>
                    <h2 class="text-2xl font-extrabold text-slate-900">${escapeHTML(job.title)}</h2>
                    <div class="flex items-center gap-2 flex-wrap mt-1">
                        <p class="text-base font-semibold text-[#0D3880]">${escapeHTML(job.companyName)}</p>
                        ${getCompanyVerificationBadge(
                            getCompanyVerificationStatus(
                                getData(DB_KEYS.USERS).find(u => u.id === job.companyId)
                            )
                        )}
                    </div>

                    <div class="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">
                        <span class="flex items-center gap-1.5">
                            <i data-lucide="map-pin" class="w-4 h-4 text-slate-400"></i>
                            ${escapeHTML(job.location)}
                        </span>
                        <span class="flex items-center gap-1.5 font-semibold text-emerald-700">
                            <i data-lucide="banknote" class="w-4 h-4 text-emerald-600"></i>
                            ${escapeHTML(job.salary)}
                        </span>
                    </div>

                    <div class="mt-5">
                        ${actionHTML}
                    </div>
                </div>

                ${highlightsList ? `
                    <div>
                        <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2.5">Keunggulan Posisi</h3>
                        <ul class="space-y-2">${highlightsList}</ul>
                    </div>
                ` : ''}

                <div>
                    <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Deskripsi Pekerjaan</h3>
                    <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">${escapeHTML(job.description)}</p>
                </div>

                <div>
                    <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Persyaratan</h3>
                    <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">${escapeHTML(job.requirements)}</p>
                </div>
            </div>
        `;
    }

    function bindJobDetailActions(container, job) {
        const applyBtn = container.querySelector('.btn-apply-now');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => openApplyModal(job));
        }
    }

    // Mobile Job Detail Modal
    const mobileJobModal = document.getElementById('mobile-job-modal');
    const mobileJobDetailBody = document.getElementById('mobile-job-detail-body');
    document.getElementById('btn-close-mobile-job').addEventListener('click', () => {
        mobileJobModal.classList.add('hidden');
    });
    mobileJobModal.addEventListener('click', e => {
        if (e.target === mobileJobModal) mobileJobModal.classList.add('hidden');
    });

    function openMobileJobModal(jobId) {
        const job = getData(DB_KEYS.JOBS).find(j => j.id === jobId);
        if (!job) return;
        mobileJobDetailBody.innerHTML = buildJobDetailHTML(job);
        bindJobDetailActions(mobileJobDetailBody, job);
        mobileJobModal.classList.remove('hidden');
        refreshIcons();
    }

    // Search & Filter Listeners
    document.getElementById('btn-search').addEventListener('click', () => {
        appState.filters.keyword = document.getElementById('search-keyword').value;
        appState.filters.location = document.getElementById('search-location').value;
        renderJobs();
    });

    ['search-keyword', 'search-location'].forEach(id => {
        document.getElementById(id).addEventListener('input', e => {
            if (id === 'search-keyword') appState.filters.keyword = e.target.value;
            if (id === 'search-location') appState.filters.location = e.target.value;
            renderJobs();
        });
    });

    document.querySelectorAll('.filter-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            appState.filters.type = btn.dataset.type;
            updateTypeFilterButtons();
            renderJobs();
        });
    });

    document.getElementById('filter-category').addEventListener('change', e => {
        appState.filters.category = e.target.value;
        renderJobs();
    });

    // ==========================================
    // 8. LAMAR PEKERJAAN & RIWAYAT PELAMAR
    // ==========================================

    const applyModal = document.getElementById('apply-modal');
    const formApply = document.getElementById('form-apply');

    document.getElementById('btn-close-apply').addEventListener('click', () => applyModal.classList.add('hidden'));
    applyModal.addEventListener('click', e => {
        if (e.target === applyModal) applyModal.classList.add('hidden');
    });

    function openApplyModal(job) {
        const user = getCurrentUser();
        if (!user) {
            mobileJobModal.classList.add('hidden');
            openAuthModal();
            showToast('Silakan masuk sebagai Pencari Kerja untuk melamar.', 'info');
            return;
        }
        if (user.role !== 'applicant') {
            showToast('Hanya akun Pencari Kerja yang dapat melamar lowongan.', 'error');
            return;
        }

        document.getElementById('apply-job-id').value = job.id;
        document.getElementById('apply-job-subtitle').textContent = `${job.title} - ${job.companyName}`;
        document.getElementById('apply-applicant-info').textContent = `${user.name} (${user.email})`;
        formApply.reset();
        applyModal.classList.remove('hidden');
    }

    formApply.addEventListener('submit', event => {
        event.preventDefault();
        const user = getCurrentUser();
        if (!user || user.role !== 'applicant') return;

        const jobId = document.getElementById('apply-job-id').value;
        const cvLink = sanitizeUrl(document.getElementById('apply-cv-link').value);
        const note = document.getElementById('apply-note').value.trim();

        const applications = getData(DB_KEYS.APPLICATIONS);
        if (applications.some(a => a.jobId === jobId && a.applicantId === user.id)) {
            showToast('Kamu sudah melamar lowongan ini.', 'error');
            applyModal.classList.add('hidden');
            return;
        }

        applications.unshift({
            id: createID('app'),
            jobId,
            applicantId: user.id,
            applicantName: user.name,
            applicantEmail: user.email,
            cvLink,
            note,
            status: 'Menunggu',
            appliedAt: formatDateToday()
        });

        saveData(DB_KEYS.APPLICATIONS, applications);
        applyModal.classList.add('hidden');
        mobileJobModal.classList.add('hidden');
        renderJobs();
        showToast('Lamaran berhasil dikirim! Pantau statusnya di menu Lamaran Saya.', 'success');
    });

    function renderApplicantApplications() {
        const container = document.getElementById('view-my-applications');
        const user = getCurrentUser();
        if (!container || !user) return;

        const jobs = getData(DB_KEYS.JOBS);
        const myApps = getData(DB_KEYS.APPLICATIONS).filter(a => a.applicantId === user.id);

        container.innerHTML = `
            <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                    <h1 class="text-2xl font-extrabold text-[#0D3880]">Riwayat Lamaran Saya</h1>
                    <p class="text-sm text-slate-500 mt-1">Pantau progres lamaran pekerjaan yang sudah kamu kirim.</p>
                </div>
                <button id="btn-back-to-jobs" class="bg-[#0D3880] hover:bg-blue-900 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition cursor-pointer">
                    + Cari Lowongan Lain
                </button>
            </div>

            ${myApps.length === 0 ? `
                <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                    <i data-lucide="inbox" class="w-10 h-10 text-slate-300 mx-auto mb-3"></i>
                    <p class="text-base font-bold text-slate-700">Belum ada lamaran terkirim</p>
                    <p class="text-sm text-slate-400 mt-1">Jelajahi lowongan yang tersedia dan kirim lamaran pertamamu.</p>
                </div>
            ` : `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${myApps.map(app => {
                        const job = jobs.find(j => j.id === app.jobId);
                        return `
                            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
                                <div class="flex items-start justify-between gap-2">
                                    <div>
                                        <h3 class="font-bold text-slate-900 text-base">${escapeHTML(job ? job.title : 'Lowongan Telah Dihapus')}</h3>
                                        <div class="flex items-center gap-2 flex-wrap">
                                        <p class="text-sm font-semibold text-[#0D3880]">${escapeHTML(job ? job.companyName : '-')}</p>
                                        ${job ? getCompanyVerificationBadge(
                                            getCompanyVerificationStatus(
                                                getData(DB_KEYS.USERS).find(u => u.id === job.companyId)
                                            )
                                        ) : ''}
                                    </div>
                                    </div>
                                    ${getStatusBadge(app.status)}
                                </div>
                                <div class="text-xs text-slate-500 flex flex-wrap gap-3">
                                    <span class="flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${escapeHTML(app.appliedAt)}</span>
                                    ${job ? `<span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${escapeHTML(job.location)}</span>` : ''}
                                </div>
                                <p class="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">${escapeHTML(app.note)}</p>
                                <div class="pt-1">
                                    <a href="${escapeHTML(sanitizeUrl(app.cvLink))}" target="_blank" rel="noopener noreferrer"
                                       class="inline-flex items-center gap-1.5 text-xs font-bold text-[#E60278] hover:underline">
                                        <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Lihat Link CV / Portofolio
                                    </a>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `}
        `;

        document.getElementById('btn-back-to-jobs').addEventListener('click', () => switchView('jobs'));
        refreshIcons();
    }

    // ==========================================
    // 9. DASHBOARD PERUSAHAAN
    // ==========================================

    const jobFormModal = document.getElementById('job-form-modal');
    const formJob = document.getElementById('form-job');

    document.getElementById('btn-close-job-form').addEventListener('click', () => jobFormModal.classList.add('hidden'));
    document.getElementById('btn-cancel-job-form').addEventListener('click', () => jobFormModal.classList.add('hidden'));
    jobFormModal.addEventListener('click', e => {
        if (e.target === jobFormModal) jobFormModal.classList.add('hidden');
    });

    function openJobFormModal(jobToEdit = null) {
        const currentUser = getCurrentUser();
    const verificationStatus = getCompanyVerificationStatus(currentUser);

    if (verificationStatus !== 'verified') {
        showToast(
            'Perusahaan kamu belum terverifikasi. Tunggu persetujuan admin.',
            'error'
        );
        return;
    }
        formJob.reset();
        if (jobToEdit) {
            document.getElementById('job-form-title').textContent = 'Edit Lowongan';
            document.getElementById('job-edit-id').value = jobToEdit.id;
            document.getElementById('job-input-title').value = jobToEdit.title;
            document.getElementById('job-input-location').value = jobToEdit.location;
            document.getElementById('job-input-type').value = jobToEdit.type;
            document.getElementById('job-input-category').value = jobToEdit.category || 'IT & Software';
            document.getElementById('job-input-salary').value = jobToEdit.salary;
            document.getElementById('job-input-highlights').value = (jobToEdit.highlights || []).join('\n');
            document.getElementById('job-input-description').value = jobToEdit.description;
            document.getElementById('job-input-requirements').value = jobToEdit.requirements;
        } else {
            document.getElementById('job-form-title').textContent = 'Posting Lowongan Baru';
            document.getElementById('job-edit-id').value = '';
        }
        jobFormModal.classList.remove('hidden');
    }

    formJob.addEventListener('submit', event => {
        event.preventDefault();
        const currentUser = getCurrentUser();

    if (getCompanyVerificationStatus(currentUser) !== 'verified') {
        showToast(
            'Akun perusahaan belum terverifikasi. Lowongan tidak dapat disimpan.',
            'error'
        );
        return;
    }
        
        const user = getCurrentUser();
        if (!user || user.role !== 'company') return;

        const editId = document.getElementById('job-edit-id').value;
        const title = document.getElementById('job-input-title').value.trim();
        const location = document.getElementById('job-input-location').value.trim();
        const type = document.getElementById('job-input-type').value;
        const category = document.getElementById('job-input-category').value;
        const salary = document.getElementById('job-input-salary').value.trim();
        const highlights = document.getElementById('job-input-highlights').value
            .split('\n')
            .map(s => s.trim())
            .filter(Boolean);
        const description = document.getElementById('job-input-description').value.trim();
        const requirements = document.getElementById('job-input-requirements').value.trim();

        const jobs = getData(DB_KEYS.JOBS);

        if (editId) {
            const idx = jobs.findIndex(j => j.id === editId && j.companyId === user.id);
            if (idx !== -1) {
                jobs[idx] = {
                    ...jobs[idx],
                    title,
                    location,
                    type,
                    category,
                    salary,
                    highlights,
                    description,
                    requirements
                };
                saveData(DB_KEYS.JOBS, jobs);
                showToast('Lowongan berhasil diperbarui.', 'success');
            }
        } else {
            const newJob = {
                id: createID('j'),
                companyId: user.id,
                companyName: user.companyName || user.name,
                title,
                location,
                type,
                category,
                salary,
                postedAt: 'Baru saja',
                highlights,
                description,
                requirements
            };
            jobs.unshift(newJob);
            saveData(DB_KEYS.JOBS, jobs);
            showToast('Lowongan baru berhasil diposting!', 'success');
        }

        jobFormModal.classList.add('hidden');
        renderCompanyDashboard();
    });

    function renderCompanyDashboard() {
        const container = document.getElementById('view-company-dashboard');
        const user = getCurrentUser();
        if (!container || !user || user.role !== 'company') return;

        const allJobs = getData(DB_KEYS.JOBS);
        const myJobs = allJobs.filter(j => j.companyId === user.id);
        const myJobIds = new Set(myJobs.map(j => j.id));
        const allApps = getData(DB_KEYS.APPLICATIONS);
        const myApps = allApps.filter(a => myJobIds.has(a.jobId));

        const filteredApps = appState.companyApplicantFilterJobId === 'all'
            ? myApps
            : myApps.filter(a => a.jobId === appState.companyApplicantFilterJobId);

        const countPending = myApps.filter(a => a.status === 'Menunggu' || a.status === 'Diproses').length;
        const countAccepted = myApps.filter(a => a.status === 'Diterima').length;

        container.innerHTML = `
            <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
                <div>
                    <h1 class="text-2xl font-extrabold text-[#0D3880]">Dashboard Perusahaan</h1>
                    <p class="text-sm text-slate-500 mt-1">${escapeHTML(user.companyName || user.name)} &bull; Kelola lowongan dan seleksi pelamar</p>
                </div>
                <button id="btn-new-job" class="bg-[#E60278] hover:bg-[#c40266] text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer flex items-center gap-2">
                    <i data-lucide="plus-circle" class="w-4 h-4"></i>
                    <span>Posting Lowongan Baru</span>
                </button>
            </div>

            <!-- Statistik Ringkas -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Lowongan Aktif</p>
                    <p class="text-2xl font-extrabold text-[#0D3880] mt-1">${myJobs.length}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Total Pelamar Masuk</p>
                    <p class="text-2xl font-extrabold text-slate-900 mt-1">${myApps.length}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Perlu Ditinjau</p>
                    <p class="text-2xl font-extrabold text-amber-600 mt-1">${countPending}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Kandidat Diterima</p>
                    <p class="text-2xl font-extrabold text-emerald-600 mt-1">${countAccepted}</p>
                </div>
            </div>

            <!-- Daftar Lowongan Milik Perusahaan -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
                <h2 class="text-lg font-bold text-slate-900 mb-4">Lowongan Saya</h2>
                ${myJobs.length === 0 ? `
                    <p class="text-sm text-slate-500">Belum ada lowongan yang diposting. Klik tombol "Posting Lowongan Baru" di atas.</p>
                ` : `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${myJobs.map(job => {
                            const applicantTotal = myApps.filter(a => a.jobId === job.id).length;
                            return `
                                <div class="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3">
                                    <div>
                                        <div class="flex items-center justify-between gap-2 mb-1">
                                            <span class="text-xs font-bold text-[#0D3880] bg-blue-50 px-2.5 py-0.5 rounded-full">${escapeHTML(job.type)}</span>
                                            <span class="text-xs text-slate-500 font-semibold">${applicantTotal} Pelamar</span>
                                        </div>
                                        <h3 class="font-bold text-slate-900">${escapeHTML(job.title)}</h3>
                                        <p class="text-xs text-slate-500 mt-0.5">${escapeHTML(job.location)} &bull; ${escapeHTML(job.salary)}</p>
                                    </div>
                                    <div class="flex items-center gap-2 pt-2 border-t border-slate-100">
                                        <button data-edit-job="${escapeHTML(job.id)}" class="btn-edit-job text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">Edit</button>
                                        <button data-delete-job="${escapeHTML(job.id)}" class="btn-delete-company-job text-xs font-bold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer">Hapus</button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>

            <!-- Daftar Pelamar Masuk -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
                    <h2 class="text-lg font-bold text-slate-900">Pelamar Masuk</h2>
                    <select id="company-filter-job" class="border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#0D3880]">
                        <option value="all">Semua Lowongan (${myApps.length})</option>
                        ${myJobs.map(j => `
                            <option value="${escapeHTML(j.id)}" ${appState.companyApplicantFilterJobId === j.id ? 'selected' : ''}>
                                ${escapeHTML(j.title)}
                            </option>
                        `).join('')}
                    </select>
                </div>

                ${filteredApps.length === 0 ? `
                    <p class="text-sm text-slate-500 py-6 text-center">Belum ada pelamar untuk filter ini.</p>
                ` : `
                    <div class="space-y-3">
                        ${filteredApps.map(app => {
                            const job = myJobs.find(j => j.id === app.jobId);
                            return `
                                <div class="border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div class="space-y-1.5 flex-1">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <h3 class="font-bold text-slate-900">${escapeHTML(app.applicantName)}</h3>
                                            <span class="text-xs text-slate-500">(${escapeHTML(app.applicantEmail)})</span>
                                            ${getStatusBadge(app.status)}
                                        </div>
                                        <p class="text-xs font-semibold text-[#0D3880]">
                                            Melamar: ${escapeHTML(job ? job.title : '-')} &bull; ${escapeHTML(app.appliedAt)}
                                        </p>
                                        <p class="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg">${escapeHTML(app.note)}</p>
                                        <a href="${escapeHTML(sanitizeUrl(app.cvLink))}" target="_blank" rel="noopener noreferrer"
                                           class="inline-flex items-center gap-1 text-xs font-bold text-[#E60278] hover:underline">
                                            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Buka CV / Portofolio
                                        </a>
                                    </div>

                                    <div class="shrink-0 flex flex-col gap-1.5 min-w-[160px]">
                                        <label class="text-[11px] font-bold uppercase text-slate-400">Ubah Status</label>
                                        <select data-app-id="${escapeHTML(app.id)}" class="select-app-status border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0D3880] cursor-pointer">
                                            <option value="Menunggu" ${app.status === 'Menunggu' ? 'selected' : ''}>Menunggu</option>
                                            <option value="Diproses" ${app.status === 'Diproses' ? 'selected' : ''}>Diproses</option>
                                            <option value="Diterima" ${app.status === 'Diterima' ? 'selected' : ''}>Diterima</option>
                                            <option value="Ditolak" ${app.status === 'Ditolak' ? 'selected' : ''}>Ditolak</option>
                                        </select>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>
        `;

        document.getElementById('btn-new-job').addEventListener('click', () => openJobFormModal(null));

        document.getElementById('company-filter-job').addEventListener('change', e => {
            appState.companyApplicantFilterJobId = e.target.value;
            renderCompanyDashboard();
        });

        document.querySelectorAll('.btn-edit-job').forEach(btn => {
            btn.addEventListener('click', () => {
                const job = getData(DB_KEYS.JOBS).find(j => j.id === btn.dataset.editJob);
                if (job) openJobFormModal(job);
            });
        });

        document.querySelectorAll('.btn-delete-company-job').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Yakin ingin menghapus lowongan ini? Data lamaran terkait juga akan dihapus.')) return;
                const jobId = btn.dataset.deleteJob;
                saveData(DB_KEYS.JOBS, getData(DB_KEYS.JOBS).filter(j => j.id !== jobId));
                saveData(DB_KEYS.APPLICATIONS, getData(DB_KEYS.APPLICATIONS).filter(a => a.jobId !== jobId));
                showToast('Lowongan berhasil dihapus.', 'info');
                renderCompanyDashboard();
            });
        });

        document.querySelectorAll('.select-app-status').forEach(select => {
            select.addEventListener('change', e => {
                const appId = select.dataset.appId;
                const newStatus = e.target.value;
                const apps = getData(DB_KEYS.APPLICATIONS);
                const idx = apps.findIndex(a => a.id === appId);
                if (idx !== -1) {
                    apps[idx].status = newStatus;
                    saveData(DB_KEYS.APPLICATIONS, apps);
                    showToast(`Status lamaran diubah menjadi "${newStatus}".`, 'success');
                    renderCompanyDashboard();
                }
            });
        });

        refreshIcons();
    }

    // ==========================================
    // 10. DASHBOARD ADMIN
    // ==========================================

    function renderAdminDashboard() {
        const container = document.getElementById('view-admin-dashboard');
        const currentUser = getCurrentUser();
        if (!container || !currentUser || currentUser.role !== 'admin') return;

        const users = getData(DB_KEYS.USERS);
        const jobs = getData(DB_KEYS.JOBS);
        const apps = getData(DB_KEYS.APPLICATIONS);

        const totalApplicants = users.filter(u => u.role === 'applicant').length;
    const totalCompanies = users.filter(u => u.role === 'company').length;

    const pendingCompanies = users.filter(
        u => u.role === 'company' && u.verificationStatus === 'pending'
    );

    const verifiedCompanies = users.filter(
        u => u.role === 'company' && u.verificationStatus === 'verified'
    );

    const rejectedCompanies = users.filter(
        u => u.role === 'company' && u.verificationStatus === 'rejected'
    );

    let tabContentHTML = '';

        if (appState.adminActiveTab === 'verification') {
        tabContentHTML = `
            <div class="space-y-6">

                <div>
                    <h3 class="font-bold text-lg text-slate-800">
                        Perusahaan Menunggu Verifikasi
                    </h3>
                    <p class="text-sm text-slate-500 mb-4">
                        Periksa perusahaan sebelum memberikan persetujuan.
                    </p>

                    ${pendingCompanies.length === 0
                        ? '<p class="text-sm text-slate-400 py-4">Belum ada perusahaan yang menunggu verifikasi.</p>'
                        : pendingCompanies.map(company => `
                            <div class="border border-amber-200 rounded-xl p-4 mb-3">
                                <h4 class="font-bold text-slate-900">${escapeHTML(company.companyName || company.name)}</h4>
                                <p class="text-sm text-slate-600">${escapeHTML(company.name)}</p>
                                <p class="text-sm text-slate-500">${escapeHTML(company.email)}</p>

                                <div class="flex gap-2 mt-4">
                                    <button
                                        data-verify-approve="${escapeHTML(company.id)}"
                                        class="btn-verify-approve bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
                                        Setujui
                                    </button>

                                    <button
                                        data-verify-reject="${escapeHTML(company.id)}"
                                        class="btn-verify-reject bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
                                        Tolak
                                    </button>
                                </div>
                            </div>
                        `).join('')
                    }
                </div>

                <div>
                    <h3 class="font-bold text-lg text-emerald-700">
                        Perusahaan Terverifikasi (${verifiedCompanies.length})
                    </h3>
                    ${verifiedCompanies.map(company => `
                        <div class="flex items-center justify-between gap-3 py-2 border-b">
                            <div>
                                <p class="text-sm font-semibold text-slate-700">${escapeHTML(company.companyName || company.name)}</p>
                                <p class="text-xs text-slate-400">${escapeHTML(company.email)}</p>
                            </div>
                            <button data-verify-revoke="${escapeHTML(company.id)}"
                                class="btn-verify-revoke text-xs font-bold text-red-600 border border-red-200 hover:bg-red-50 px-3 py-2 rounded-lg">
                                Cabut Verified
                            </button>
                        </div>
                    `).join('') || '<p class="text-sm text-slate-400 py-2">Belum ada perusahaan terverifikasi.</p>'}
                </div>

                <div>
                    <h3 class="font-bold text-lg text-red-700">
                        Perusahaan Ditolak (${rejectedCompanies.length})
                    </h3>
                    ${rejectedCompanies.map(company => `
                        <div class="py-2 border-b">
                            <p class="text-sm font-bold">${escapeHTML(company.companyName || company.name)}</p>
                            <p class="text-xs text-slate-500">
                                Alasan: ${escapeHTML(company.rejectionReason || 'Tidak ada keterangan')}
                            </p>
                        </div>
                    `).join('') || '<p class="text-sm text-slate-400 py-2">Belum ada perusahaan ditolak.</p>'}
                </div>

            </div>
        `;
    } else if (appState.adminActiveTab === 'users') {
        tabContentHTML = `
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                        <thead class="bg-slate-50 text-slate-500 text-xs uppercase">
                            <tr>
                                <th class="px-4 py-3">Nama / Perusahaan</th>
                                <th class="px-4 py-3">Email</th>
                                <th class="px-4 py-3">Role</th>
                                <th class="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${users.map(u => `
                                <tr class="hover:bg-slate-50">
                                    <td class="px-4 py-3">
                                        <p class="font-bold text-slate-900">${escapeHTML(u.name)}</p>
                                        ${u.companyName ? `<p class="text-xs text-[#0D3880]">${escapeHTML(u.companyName)}</p>` : ''}
                                    </td>
                                    <td class="px-4 py-3 text-slate-600">${escapeHTML(u.email)}</td>
                                    <td class="px-4 py-3">
                                        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                            u.role === 'admin' ? 'bg-slate-800 text-white' :
                                            u.role === 'company' ? 'bg-pink-50 text-[#E60278]' :
                                            'bg-blue-50 text-[#0D3880]'
                                        }">${escapeHTML(u.role)}</span>
                                    </td>
                                    <td class="px-4 py-3 text-right">
                                        ${u.id === currentUser.id
                                            ? '<span class="text-xs text-slate-400 italic">Akun Aktif</span>'
                                            : `<button data-admin-del-user="${escapeHTML(u.id)}" class="btn-admin-del-user text-xs font-bold text-red-600 hover:underline cursor-pointer">Hapus</button>`
                                        }
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else if (appState.adminActiveTab === 'jobs') {
            tabContentHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="bg-slate-50 text-slate-500 text-xs uppercase">
                            <tr>
                                <th class="px-4 py-3">Posisi &amp; Kategori</th>
                                <th class="px-4 py-3">Perusahaan</th>
                                <th class="px-4 py-3">Lokasi &amp; Tipe</th>
                                <th class="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${jobs.map(j => `
                                <tr class="hover:bg-slate-50">
                                    <td class="px-4 py-3">
                                        <p class="font-bold text-slate-900">${escapeHTML(j.title)}</p>
                                        <p class="text-xs text-slate-500">${escapeHTML(j.category || 'Umum')}</p>
                                    </td>
                                    <td class="px-4 py-3 text-slate-700 font-medium">${escapeHTML(j.companyName)}</td>
                                    <td class="px-4 py-3 text-xs text-slate-600">${escapeHTML(j.location)} &bull; ${escapeHTML(j.type)}</td>
                                    <td class="px-4 py-3 text-right">
                                        <button data-admin-del-job="${escapeHTML(j.id)}" class="btn-admin-del-job text-xs font-bold text-red-600 hover:underline cursor-pointer">Hapus</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } else {
            tabContentHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="bg-slate-50 text-slate-500 text-xs uppercase">
                            <tr>
                                <th class="px-4 py-3">Pelamar</th>
                                <th class="px-4 py-3">Lowongan</th>
                                <th class="px-4 py-3">Tanggal</th>
                                <th class="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${apps.map(a => {
                                const job = jobs.find(j => j.id === a.jobId);
                                return `
                                    <tr class="hover:bg-slate-50">
                                        <td class="px-4 py-3">
                                            <p class="font-bold text-slate-900">${escapeHTML(a.applicantName)}</p>
                                            <p class="text-xs text-slate-500">${escapeHTML(a.applicantEmail)}</p>
                                        </td>
                                        <td class="px-4 py-3">
                                            <p class="font-medium text-slate-800">${escapeHTML(job ? job.title : 'Dihapus')}</p>
                                            <p class="text-xs text-slate-500">${escapeHTML(job ? job.companyName : '-')}</p>
                                        </td>
                                        <td class="px-4 py-3 text-xs text-slate-500">${escapeHTML(a.appliedAt)}</td>
                                        <td class="px-4 py-3">${getStatusBadge(a.status)}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        container.innerHTML = `
            <div class="mb-6">
                <h1 class="text-2xl font-extrabold text-[#0D3880]">Dashboard Admin LokerHub</h1>
                <p class="text-sm text-slate-500 mt-1">Pantau statistik platform dan kelola data pengguna, perusahaan, serta lowongan.</p>
            </div>

            <!-- Statistik Platform -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Total Pencari Kerja</p>
                    <p class="text-2xl font-extrabold text-[#0D3880] mt-1">${totalApplicants}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Total Perusahaan</p>
                    <p class="text-2xl font-extrabold text-[#E60278] mt-1">${totalCompanies}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Total Lowongan</p>
                    <p class="text-2xl font-extrabold text-slate-900 mt-1">${jobs.length}</p>
                </div>
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <p class="text-xs font-semibold text-slate-500">Total Lamaran</p>
                    <p class="text-2xl font-extrabold text-emerald-600 mt-1">${apps.length}</p>
                </div>
            </div>

            <!-- Tab Manajemen -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="border-b border-slate-200 px-6 pt-4 flex space-x-6 text-sm font-bold">
                    <button data-admin-tab="users" class="pb-3 cursor-pointer ${appState.adminActiveTab === 'users' ? 'text-[#0D3880] border-b-2 border-[#0D3880]' : 'text-slate-500'}">
                        Pengguna &amp; Perusahaan (${users.length})
                    </button>
                    <button data-admin-tab="verification"
                        class="pb-3 cursor-pointer ${
                            appState.adminActiveTab === 'verification'
                                ? 'text-[#0D3880] border-b-2 border-[#0D3880]'
                                : 'text-slate-500'
                        }">
                        Verifikasi Perusahaan (${pendingCompanies.length})
                    </button>
                    <button data-admin-tab="jobs" class="pb-3 cursor-pointer ${appState.adminActiveTab === 'jobs' ? 'text-[#0D3880] border-b-2 border-[#0D3880]' : 'text-slate-500'}">
                        Semua Lowongan (${jobs.length})
                    </button>
                    <button data-admin-tab="applications" class="pb-3 cursor-pointer ${appState.adminActiveTab === 'applications' ? 'text-[#0D3880] border-b-2 border-[#0D3880]' : 'text-slate-500'}">
                        Semua Lamaran (${apps.length})
                    </button>
                </div>
                <div class="p-4">
                    ${tabContentHTML}
                </div>
            </div>
        `;

        document.querySelectorAll('[data-admin-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                appState.adminActiveTab = btn.dataset.adminTab;
                renderAdminDashboard();
            });
        });
        // ==========================================
    // AKSI VERIFIKASI PERUSAHAAN
    // ==========================================

    // Tombol Setujui
    document.querySelectorAll('.btn-verify-approve').forEach(btn => {
        btn.addEventListener('click', () => {
            const companyId = btn.dataset.verifyApprove;
            const users = getData(DB_KEYS.USERS);

            const company = users.find(u => u.id === companyId);

            if (!company) {
                showToast('Perusahaan tidak ditemukan.', 'error');
                return;
            }

            company.verificationStatus = 'verified';
            delete company.rejectionReason;

            saveData(DB_KEYS.USERS, users);

            showToast('Perusahaan berhasil diverifikasi!', 'success');
            renderAdminDashboard();
        });
    });

    // Tombol Cabut Verified
    document.querySelectorAll('.btn-verify-revoke').forEach(btn => {
        btn.addEventListener('click', () => {
            const companyId = btn.dataset.verifyRevoke;

            if (!confirm('Cabut status Verified perusahaan ini? Perusahaan tidak dapat memposting lowongan baru sampai diverifikasi kembali.')) return;

            const users = getData(DB_KEYS.USERS);
            const company = users.find(u => u.id === companyId && u.role === 'company');

            if (!company) {
                showToast('Perusahaan tidak ditemukan.', 'error');
                return;
            }

            company.verificationStatus = 'pending';
            delete company.rejectionReason;
            saveData(DB_KEYS.USERS, users);

            showToast('Status Verified perusahaan berhasil dicabut.', 'info');
            renderAdminDashboard();
        });
    });

    // Tombol Tolak
    document.querySelectorAll('.btn-verify-reject').forEach(btn => {
        btn.addEventListener('click', () => {
            const companyId = btn.dataset.verifyReject;

            const reason = prompt('Masukkan alasan penolakan perusahaan:');

            if (reason === null) return;

            if (!reason.trim()) {
                showToast('Alasan penolakan wajib diisi.', 'error');
                return;
            }

            const users = getData(DB_KEYS.USERS);
            const company = users.find(u => u.id === companyId);

            if (!company) {
                showToast('Perusahaan tidak ditemukan.', 'error');
                return;
            }

            company.verificationStatus = 'rejected';
            company.rejectionReason = reason.trim();

            saveData(DB_KEYS.USERS, users);

            showToast('Perusahaan berhasil ditolak.', 'info');
            renderAdminDashboard();
        });
    });
        
        document.querySelectorAll('.btn-admin-del-user').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Hapus pengguna ini beserta lowongan/lamaran terkait?')) return;
                const uid = btn.dataset.adminDelUser;
                const remainingUsers = getData(DB_KEYS.USERS).filter(u => u.id !== uid);
                const removedJobIds = new Set(getData(DB_KEYS.JOBS).filter(j => j.companyId === uid).map(j => j.id));
                const remainingJobs = getData(DB_KEYS.JOBS).filter(j => j.companyId !== uid);
                const remainingApps = getData(DB_KEYS.APPLICATIONS).filter(a => a.applicantId !== uid && !removedJobIds.has(a.jobId));

                saveData(DB_KEYS.USERS, remainingUsers);
                saveData(DB_KEYS.JOBS, remainingJobs);
                saveData(DB_KEYS.APPLICATIONS, remainingApps);
                showToast('Pengguna berhasil dihapus.', 'info');
                renderAdminDashboard();
            });
        });

        document.querySelectorAll('.btn-admin-del-job').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Hapus lowongan ini dari platform?')) return;
                const jid = btn.dataset.adminDelJob;
                saveData(DB_KEYS.JOBS, getData(DB_KEYS.JOBS).filter(j => j.id !== jid));
                saveData(DB_KEYS.APPLICATIONS, getData(DB_KEYS.APPLICATIONS).filter(a => a.jobId !== jid));
                showToast('Lowongan berhasil dihapus.', 'info');
                renderAdminDashboard();
            });
        });

        refreshIcons();
    }

    // ==========================================
    // 11. INISIALISASI APLIKASI
    // ==========================================

    // Tutup semua modal dengan tombol Esc
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        [authModal, mobileJobModal, applyModal, jobFormModal].forEach(m => m.classList.add('hidden'));
    });

    document.getElementById('brand-logo').addEventListener('click', e => {
        e.preventDefault();
        switchView('jobs');
    });

    document.getElementById('btn-reset-demo').addEventListener('click', () => {
        if (confirm('Reset semua data ke kondisi demo awal?')) {
            resetDemoDatabase();
        }
    });

    initDatabase();
    renderNavigation();
    renderJobs();
    refreshIcons();
