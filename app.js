// ==========================================
// LOKERHUB DATABASE ENGINE (localStorage)
// ==========================================

const DB_KEYS = {
    USERS: 'lokerhub_users',
    JOBS: 'lokerhub_jobs',
    APPLICATIONS: 'lokerhub_applications',
    CURRENT_USER: 'lokerhub_current_user'
};

// Data Awal
const INITIAL_USERS = [
    { id: 'u1', name: 'Super Admin', email: 'admin@lokerhub.id', password: '123', role: 'admin' },
    { id: 'u2', name: 'HRD TechNusantara', email: 'hr@technusantara.co.id', password: '123', role: 'company', companyName: 'PT Tech Nusantara Digital' },
    { id: 'u3', name: 'Rizky Pratama', email: 'dika@gmail.com', password: '123', role: 'applicant' }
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
        description: 'Kami mencari Frontend Web Developer yang bersemangat membangun produk digital berskala nasional. Kandidat ideal menguasai HTML, CSS, JavaScript modern, dan terbiasa menggunakan Git.',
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
        description: 'Bertanggung jawab menciptakan desain produk yang intuitif, bersih, dan ramah pengguna dari tahap riset hingga handoff ke developer.',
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
        description: 'Membuat strategi konten kreatif yang relevan dengan audiens muda serta meningkatkan brand awareness perusahaan.',
        requirements: 'Kreatif, komunikatif, dan memiliki portofolio pengelolaan media sosial.'
    }
];

// Fungsi Inisialisasi
function initDatabase() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(DB_KEYS.JOBS)) {
        localStorage.setItem(DB_KEYS.JOBS, JSON.stringify(INITIAL_JOBS));
    }
    if (!localStorage.getItem(DB_KEYS.APPLICATIONS)) {
        localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify([]));
    }
}

// database & render ikon
initDatabase();
if (window.lucide) {
    lucide.createIcons();
}

// Menampilkan daftar kartu lowongan di kolom kiri
const jobsData = JSON.parse(localStorage.getItem(DB_KEYS.JOBS)) || [];
const jobCountEl = document.getElementById('job-count');
const jobListEl = document.getElementById('job-list');

if (jobCountEl) {
    jobCountEl.textContent = jobsData.length;
}

if (jobListEl) {
    jobListEl.innerHTML = jobsData.map(job => `
        <div class="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#0D3880] shadow-sm transition cursor-pointer">
            <span class="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0D3880] mb-2">
                ${job.type}
            </span>
            <h3 class="text-base font-bold text-slate-900">${job.title}</h3>
            <p class="text-sm text-slate-600 mt-0.5">${job.companyName}</p>
            <div class="mt-3 space-y-1 text-xs text-slate-500">
                <p class="flex items-center gap-1.5">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${job.location}
                </p>
                <p class="flex items-center gap-1.5 font-semibold text-slate-700">
                    <i data-lucide="banknote" class="w-3.5 h-3.5 text-emerald-600"></i> ${job.salary}
                </p>
            </div>
            <p class="text-[11px] text-slate-400 mt-3 pt-2.5 border-t border-slate-100">
                Diposting ${job.postedAt}
            </p>
        </div>
    `).join('');

    if (window.lucide) {
        lucide.createIcons();
    }
}
