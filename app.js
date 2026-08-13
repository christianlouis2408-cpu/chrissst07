// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-button');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}


// Dark Mode Toggle Logic
var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

if (themeToggleDarkIcon && themeToggleLightIcon) {
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        themeToggleLightIcon.classList.remove('hidden');
    } else {
        themeToggleDarkIcon.classList.remove('hidden');
    }

    var themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            themeToggleDarkIcon.classList.toggle('hidden');
            themeToggleLightIcon.classList.toggle('hidden');

            if (localStorage.getItem('color-theme')) {
                if (localStorage.getItem('color-theme') === 'light') {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('color-theme', 'dark');
                } else {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('color-theme', 'light');
                }
            } else {
                if (document.documentElement.classList.contains('dark')) {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('color-theme', 'light');
                } else {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('color-theme', 'dark');
                }
            }
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    // ===== RENDER MATERI LISTS =====
    const matInformatika = ['Kriptografi', 'UU ITE', 'Bilangan', 'Cisco'];
    const matBindo = ['Teks LHO', 'Teks Anekdot', 'Teks Hikayat', 'Teks Negosiasi', 'Teks Biografi', 'Musikalisasi Puisi'];

    function renderList(containerId, items, colorClass) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const svgPath = containerId === 'informatika-container'
            ? 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
            : 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253';

        container.innerHTML = items.map(item => `
            <div class="flex items-center gap-4 p-4 border border-gray-100 dark:border-gray-700 transition-colors hover:shadow-md transition-all group">
                <div class="w-10 h-10 rounded-full bg-om-cream dark:bg-[#1a1a1a] transition-colors flex items-center justify-center text-om-gold group-hover:bg-om-gold group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${svgPath}" />
                    </svg>
                </div>
                <h4 class="font-serif text-lg font-semibold text-om-navy dark:text-gray-100 transition-colors">${item}</h4>
            </div>
        `).join('');
    }

    renderList('informatika-container', matInformatika, 'om-gold');
    renderList('bindo-container', matBindo, 'om-burgundy');

    // ===== LESSON SCHEDULE DATA =====
    const lessonSchedule = [
        {
            day: 'SENIN', list: [
                { t: '06.30 - 07.30', s: 'Upacara / Pendampingan Wali Kelas', g: '-', i: false },
                { t: '07.30 - 08.15', s: 'Sosiologi', g: '3' },
                { t: '08.15 - 09.00', s: 'Sosiologi', g: '3' },
                { t: '09.00 - 09.30', s: 'Istirahat', g: '-', i: true },
                { t: '09.30 - 10.10', s: 'Mandarin', g: '25' },
                { t: '10.10 - 10.50', s: 'Mandarin', g: '25' },
                { t: '10.50 - 11.30', s: 'Budi Pekerti', g: '26' },
                { t: '11.30 - 12.10', s: 'B. Humanis', g: '9' },
                { t: '12.10 - 12.40', s: 'Istirahat', g: '-', i: true },
                { t: '12.40 - 13.20', s: 'Matematika Wajib', g: '10' },
                { t: '13.20 - 14.00', s: 'Ekonomi', g: '4' },
                { t: '14.00 - 14.40', s: 'Ekonomi', g: '4' }
            ]
        },
        {
            day: 'SELASA', list: [
                { t: '06.30 - 06.45', s: 'Pembiasaan Awal', g: '-' },
                { t: '06.45 - 07.30', s: 'Agama', g: '26' },
                { t: '07.30 - 08.15', s: 'Agama', g: '26' },
                { t: '08.15 - 09.00', s: 'Bahasa Indonesia', g: '17' },
                { t: '09.00 - 09.45', s: 'Bahasa Indonesia', g: '17' },
                { t: '09.45 - 10.05', s: 'Istirahat', g: '-', i: true },
                { t: '10.05 - 10.50', s: 'Geografi', g: '14' },
                { t: '10.50 - 11.35', s: 'Geografi', g: '14' },
                { t: '11.35 - 12.00', s: 'Istirahat', g: '-', i: true },
                { t: '12.00 - 12.40', s: 'Ekonomi', g: '4' },
                { t: '12.40 - 13.20', s: 'Ekonomi', g: '4' },
                { t: '13.20 - 14.00', s: 'Sosiologi', g: '3' },
                { t: '14.00 - 14.30', s: 'Sosiologi', g: '3' }
            ]
        },
        {
            day: 'RABU', list: [
                { t: '06.30 - 06.45', s: 'Pembiasaan Awal', g: '-' },
                { t: '06.45 - 07.30', s: 'Informatika', g: '22' },
                { t: '07.30 - 08.15', s: 'Informatika', g: '22' },
                { t: '08.15 - 09.00', s: 'Mandarin', g: '25' },
                { t: '09.00 - 09.30', s: 'Istirahat', g: '-', i: true },
                { t: '09.30 - 10.10', s: 'Mandarin', g: '25' },
                { t: '10.10 - 10.50', s: 'Sosiologi', g: '3' },
                { t: '10.50 - 11.30', s: 'Bahasa Indonesia', g: '17' },
                { t: '11.30 - 12.10', s: 'Kokurikuler', g: '4' },
                { t: '12.10 - 12.40', s: 'Istirahat', g: '-', i: true },
                { t: '12.40 - 13.20', s: 'Sejarah', g: '3' },
                { t: '13.20 - 14.00', s: 'Sejarah', g: '3' },
                { t: '14.00 - 14.40', s: 'Seni Budaya', g: '5' },
                { t: '14.40 - 15.20', s: 'Seni Budaya', g: '5' }
            ]
        },
        {
            day: 'KAMIS', list: [
                { t: '06.30 - 06.45', s: 'Pembiasaan Awal', g: '-' },
                { t: '06.45 - 07.30', s: 'Informatika', g: '22' },
                { t: '07.30 - 08.15', s: 'Informatika', g: '22' },
                { t: '08.15 - 09.00', s: 'Matematika Wajib', g: '10' },
                { t: '09.00 - 09.30', s: 'Istirahat', g: '-', i: true },
                { t: '09.30 - 10.15', s: 'Matematika Wajib', g: '10' },
                { t: '10.15 - 11.00', s: 'PKN', g: '2' },
                { t: '11.00 - 11.45', s: 'PKN', g: '2' },
                { t: '11.45 - 12.30', s: 'Istirahat / Makan Bersama', g: '-', i: true },
                { t: '12.30 - 13.15', s: 'Bahasa Inggris', g: '27' },
                { t: '13.15 - 13.55', s: 'Bahasa Inggris', g: '27' },
                { t: '13.55 - 14.35', s: 'Bahasa Inggris', g: '27' },
                { t: '14.35 - 15.15', s: 'Ekonomi', g: '4' }
            ]
        },
        {
            day: 'JUMAT', list: [
                { t: '06.30 - 07.15', s: 'Jumat Bersih / Sehat / Literasi / Ekspresi / Public Speaking', g: '-' },
                { t: '07.15 - 08.00', s: 'PKWU', g: '4' },
                { t: '08.00 - 08.45', s: 'PKWU', g: '4' },
                { t: '08.45 - 09.15', s: 'Istirahat', g: '-', i: true },
                { t: '09.15 - 10.00', s: 'PJOK', g: '20' },
                { t: '10.00 - 10.45', s: 'PJOK', g: '20' },
                { t: '10.45 - 11.30', s: 'B. Konseling', g: '11' },
                { t: '11.30 - 12.30', s: 'Jumat Ibadah', g: '-', sp: true },
                { t: '12.30 - 13.00', s: 'Istirahat', g: '-', i: true },
                { t: '13.00 - 13.45', s: 'Geografi', g: '14' },
                { t: '13.45 - 14.30', s: 'Geografi', g: '14' }
            ]
        }
    ];

    const dayColors = {
        'SENIN':  { header: '#1B3F7A', accent: '#2563eb', light: '#EFF6FF', dark: '#1e3a5f', badge: '#60a5fa' },
        'SELASA': { header: '#1A4731', accent: '#16a34a', light: '#F0FDF4', dark: '#14532d', badge: '#4ade80' },
        'RABU':   { header: '#7C4D00', accent: '#d97706', light: '#FFFBEB', dark: '#78350f', badge: '#fcd34d' },
        'KAMIS':  { header: '#4B1D96', accent: '#7c3aed', light: '#F5F3FF', dark: '#3b0764', badge: '#a78bfa' },
        'JUMAT':  { header: '#7C1B22', accent: '#dc2626', light: '#FFF1F2', dark: '#7f1d1d', badge: '#f87171' },
    };

    const schedContainer = document.getElementById('lesson-schedule-container');
    if (schedContainer) {
        // Compact card grid: 5 columns (one per day), each session is a small pill
        schedContainer.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            ${lessonSchedule.map(d => {
                const col = dayColors[d.day] || { header: '#1B263B', accent: '#C5A059', light: '#F9F6F0', dark: '#1c1c1c', badge: '#C5A059' };
                return `
                <div class="overflow-hidden" style="border:1px solid ${col.accent}33; border-top: 3px solid ${col.accent}; background:white;" class="dark:bg-[#252525]">
                    <!-- Day Header -->
                    <div class="px-3 py-2.5 flex items-center gap-2" style="background:${col.header};">
                        <span class="w-2 h-2 rounded-full flex-shrink-0" style="background:${col.badge}; box-shadow:0 0 0 3px ${col.badge}33;"></span>
                        <span class="font-serif text-xs font-bold tracking-widest text-white uppercase flex-grow">${d.day}</span>
                        <span class="text-[10px] text-white/50">${d.list.length}</span>
                    </div>
                    <!-- Session pills -->
                    <div class="p-2 space-y-1 bg-white dark:bg-[#252525]">
                        ${d.list.map(l => {
                            if (l.i) {
                                // Break / Istirahat
                                return `<div class="flex items-center gap-1.5 px-2 py-1 rounded" style="background:${col.accent}15;">
                                    <span class="text-xs">☕</span>
                                    <span class="text-[10px] font-semibold tracking-wide uppercase truncate" style="color:${col.accent};">${l.s}</span>
                                </div>`;
                            } else if (l.sp) {
                                // Special (Jumat Ibadah)
                                return `<div class="flex items-center gap-1.5 px-2 py-1 rounded" style="background:rgba(197,160,89,0.12); border-left:2px solid #C5A059;">
                                    <span class="text-xs">🕌</span>
                                    <div class="min-w-0">
                                        <div class="text-[9px] text-om-gold font-semibold tracking-wide uppercase">${l.t}</div>
                                        <div class="text-[10px] font-semibold text-om-navy dark:text-gray-200 truncate">${l.s}</div>
                                    </div>
                                </div>`;
                            } else {
                                // Normal lesson
                                return `<div class="flex items-center gap-1.5 px-2 py-1.5 rounded bg-gray-50 dark:bg-[#2a2a2a] hover:bg-gray-100 dark:hover:bg-[#313131] transition-colors group">
                                    <div class="min-w-0 flex-grow">
                                        <div class="text-[9px] font-mono font-semibold truncate" style="color:${col.accent};">${l.t}</div>
                                        <div class="text-[10px] font-semibold text-om-navy dark:text-gray-200 truncate leading-tight mt-0.5">${l.s}</div>
                                    </div>
                                    ${l.g !== '-' ? `<span class="flex-shrink-0 inline-flex items-center justify-center w-5 h-5 text-white font-bold text-[9px] rounded-full" style="background:${col.accent};">${l.g}</span>` : ''}
                                </div>`;
                            }
                        }).join('')}
                    </div>
                </div>`;
            }).join('')}
        </div>`;
    }

    // ===== LEGENDA KODE GURU =====
    const guruList = [
        { no: 1,  nama: 'Adi Kristanto' },
        { no: 2,  nama: 'Agus Salim' },
        { no: 3,  nama: 'Cornel Kaban' },
        { no: 4,  nama: 'Debie Lola' },
        { no: 5,  nama: 'Diyana' },
        { no: 6,  nama: 'Feby Unggul' },
        { no: 7,  nama: 'Ihwan Arif P' },
        { no: 8,  nama: 'Intan Dwi Apriliani' },
        { no: 9,  nama: 'Iriwaty Japutra' },
        { no: 10, nama: 'Jefry Corpry YH' },
        { no: 11, nama: 'Katarina' },
        { no: 12, nama: 'Marji' },
        { no: 13, nama: 'Mulyawan' },
        { no: 14, nama: 'Nur Fajar Sidik' },
        { no: 15, nama: 'Purwanto' },
        { no: 16, nama: 'Rina M. Yoniton' },
        { no: 17, nama: 'Ruly Mediana' },
        { no: 18, nama: 'Sartika' },
        { no: 19, nama: 'Satibi' },
        { no: 20, nama: 'Sopyan' },
        { no: 21, nama: 'Toto Sunoto' },
        { no: 22, nama: 'Yahya Yanuardi' },
        { no: 23, nama: 'Eduardus Laot' },
        { no: 24, nama: 'Siti Lola Y.' },
        { no: 25, nama: 'Junaidi' },
        { no: 26, nama: 'Suwarni' },
        { no: 27, nama: 'Yuli Hastuti' },
        { no: 28, nama: 'Aprodita Radisti W.' },
        { no: 29, nama: 'Tri Rahmat Basuki' },
    ];

    const legendContainer = document.getElementById('guru-legend-container');
    if (legendContainer) {
        legendContainer.innerHTML = guruList.map(g => `
            <div class="guru-badge flex items-center gap-2.5 p-2 transition-colors cursor-default">
                <span class="inline-flex items-center justify-center w-7 h-7 bg-om-navy dark:bg-om-gold text-white dark:text-om-navy font-bold text-xs flex-shrink-0" style="font-family:'Playfair Display',serif;">${g.no}</span>
                <span class="text-xs text-gray-600 dark:text-gray-300">${g.nama}</span>
            </div>
        `).join('');
    }

    const mySchedule = [
        { d: '21 Juli', t: 'Rapat CT GEREJA', c: 'forest' },
        { d: '25 Juli', t: 'Pergi dengan teman', c: 'navy' },
        { d: '7 Agustus', t: 'Ngajar B.ing Bimbel Petak Asem', c: 'burgundy' },
        { d: '8 Agustus', t: 'Rapat CT GEREJA', c: 'forest' },
        { d: '19 Agustus', t: 'Rapat terakhir CT GEREJA', c: 'navy' },
        { d: '22 Agustus', t: 'Hari H CT GEREJA', c: 'burgundy' },
        { d: '25 Agustus', t: 'Pernias Fun Day Gereja', c: 'forest' },
        { d: '28 Agustus', t: 'Acara Kebersamaan Bimbel Petak Asem', c: 'navy' },
        { d: '28-29 Agustus', t: 'Kebersamaan Kelas Omega', c: 'burgundy' },
        { d: '27 September', t: 'Percakapan Penggembalaan Gereja', c: 'forest' },
        { d: '5-24 Oktober', t: 'Magang pelayanan dikomisi pilihan setiap minggu', c: 'navy' },
        { d: '31 Okt - 1 November', t: 'Weekend Baptis', c: 'burgundy' },
        { d: '7 November', t: 'Briefing Baptisan', c: 'forest' }
    ];

    const mySchedContainer = document.getElementById('my-schedule-container');
    if (mySchedContainer) {
        mySchedContainer.innerHTML = mySchedule.map(s => `
            <div class="timeline-item relative pl-8 md:pl-12">
                <div class="timeline-dot"></div>
                <div class="timeline-card p-5 border-l-3 border-om-${s.c}">
                    <span class="text-xs font-semibold text-om-gold tracking-widest uppercase mb-1.5 block">${s.d}</span>
                    <h4 class="font-serif text-lg font-semibold text-om-navy dark:text-gray-100 transition-colors">${s.t}</h4>
                </div>
            </div>
        `).join('');
    }

    // ===== TOGGLE ARTICLE LOGIC =====
    window.toggleArticle = function(id) {
        const el = document.getElementById(id);
        const icon = document.getElementById('icon-' + id);
        if (el.classList.contains('hidden')) {
            el.classList.remove('hidden');
            if (icon) icon.classList.add('rotate-180');
        } else {
            el.classList.add('hidden');
            if (icon) icon.classList.remove('rotate-180');
        }
    };
});
