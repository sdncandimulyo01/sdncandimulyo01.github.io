// --- KONFIGURASI SPREADSHEET ---
const scriptURL = 'https://script.google.com/macros/s/AKfycbxchPySZRO87GAlqv0Vx1Gs2P5zjOavylJbkQhX4R1Gpy8EdzwgSscSeETnk1qLUU6Y/exec';
// -------------------------------

// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('active');
        // Mengubah icon bar menjadi silang jika aktif
        const icon = btn.querySelector('i');
        if (menu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    menu.querySelectorAll('a, button').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            const icon = btn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// TEACHER MODAL LOGIC
const modal = document.getElementById('teacher-modal');
const modalContent = document.getElementById('modal-content');

function openModal(element) {
    const nama = element.getAttribute('data-nama');
    const nip = element.getAttribute('data-nip');
    const jabatan = element.getAttribute('data-jabatan');
    const quote = element.getAttribute('data-quote');
    const wa = element.getAttribute('data-wa');
    const foto = element.getAttribute('data-foto');

    document.getElementById('modal-nama').innerText = nama;
    document.getElementById('modal-nip').innerText = nip;
    document.getElementById('modal-jabatan').innerText = jabatan;
    document.getElementById('modal-quote').innerText = '"' + quote + '"';

    const imgElement = document.getElementById('modal-foto');
    if (foto) {
        imgElement.src = foto;
    } else {
        imgElement.src = 'https://placehold.co/300x400?text=No+Foto';
    }

    const waLink = document.getElementById('modal-wa-link');
    if (wa) {
        const cleanWa = wa.replace(/\D/g, '');
        waLink.href = `https://wa.me/${cleanWa}`;
        waLink.style.display = 'flex';
    } else {
        waLink.style.display = 'none';
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('show');
        modalContent.classList.remove('scale-90', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeModal() {
    modal.classList.remove('show');
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-90', 'opacity-0');

    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// ACHIEVEMENT MODAL LOGIC (UPDATED FOR SLIDER)
const achModal = document.getElementById('achievement-modal');
const achModalContent = document.getElementById('ach-modal-content');

// Variables for Slider
let currentAchImages = [];
let currentAchIndex = 0;

function openAchievementModal(element) {
    const judul = element.getAttribute('data-judul');
    const sub = element.getAttribute('data-sub');
    const fotoRaw = element.getAttribute('data-foto'); // Get comma separated string
    const desc = element.getAttribute('data-desc');

    document.getElementById('ach-judul').innerText = judul;
    document.getElementById('ach-sub').innerText = sub;
    document.getElementById('ach-desc').innerText = desc;

    // Handle Multiple Images
    currentAchImages = fotoRaw.split(','); // Split string into array
    currentAchIndex = 0;

    updateSlide(); // Set initial image

    // Toggle arrows visibility based on number of images
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');

    if (currentAchImages.length > 1) {
        prevBtn.classList.remove('hidden');
        nextBtn.classList.remove('hidden');

        // Generate dots
        const dotsContainer = document.getElementById('achievement-dots');
        dotsContainer.innerHTML = '';
        for (let i = 0; i < currentAchImages.length; i++) {
            const dot = document.createElement('button');
            dot.className = `w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-white w-6' : 'bg-white/50 hover:bg-white'}`;
            dot.onclick = () => goToAchSlide(i);
            dotsContainer.appendChild(dot);
        }
        dotsContainer.classList.remove('hidden');
    } else {
        prevBtn.classList.add('hidden');
        nextBtn.classList.add('hidden');
        document.getElementById('achievement-dots').classList.add('hidden');
    }

    // Setup swipe gesture
    setupSwipeGesture();

    achModal.classList.remove('hidden');
    setTimeout(() => {
        achModalContent.classList.remove('scale-90', 'opacity-0');
        achModalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function changeSlide(direction) {
    currentAchIndex += direction;

    // Loop functionality
    if (currentAchIndex >= currentAchImages.length) {
        currentAchIndex = 0;
    } else if (currentAchIndex < 0) {
        currentAchIndex = currentAchImages.length - 1;
    }

    updateSlide();
}

function updateSlide() {
    const imgElement = document.getElementById('ach-foto');
    // Add a quick fade effect
    imgElement.style.opacity = '0.5';
    setTimeout(() => {
        imgElement.src = currentAchImages[currentAchIndex];
        imgElement.style.opacity = '1';
    }, 150);

    // Update dots
    const dotsContainer = document.getElementById('achievement-dots');
    const dots = dotsContainer.children;
    for (let i = 0; i < dots.length; i++) {
        if (i === currentAchIndex) {
            dots[i].className = 'w-6 h-2 rounded-full transition-all duration-300 bg-white';
        } else {
            dots[i].className = 'w-2 h-2 rounded-full transition-all duration-300 bg-white/50 hover:bg-white';
        }
    }
}

function goToAchSlide(index) {
    currentAchIndex = index;
    updateSlide();
}

// Swipe gesture support
let touchStartX = 0;
let touchEndX = 0;

function setupSwipeGesture() {
    const imgElement = document.getElementById('ach-foto');

    imgElement.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    imgElement.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50; // Minimum distance for swipe
    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left - next slide
        changeSlide(1);
    }
    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right - previous slide
        changeSlide(-1);
    }
}

function closeAchievementModal() {
    achModalContent.classList.remove('scale-100', 'opacity-100');
    achModalContent.classList.add('scale-90', 'opacity-0');

    setTimeout(() => {
        achModal.classList.add('hidden');
    }, 300);
}

// HIGHLIGHT MODAL LOGIC
const highlightModal = document.getElementById('highlight-modal');
const highlightModalContent = document.getElementById('highlight-modal-content');

const highlightData = {
    berprestasi: {
        title: '🏆 Siswa Siswi Berprestasi',
        icon: 'fas fa-trophy text-red-500',
        bgColor: 'bg-red-500',
        desc: 'SDN Candimulyo 01 adalah rumah bagi para juara! Siswa-siswi kami telah membuktikan kehebatan mereka dalam berbagai kompetisi tingkat kabupaten, provinsi, bahkan nasional.',
        points: [
            '✨ Juara Karate tingkat kota dan provinsi',
            '🥇 Polisi Cilik terbaik se-Kabupaten Madiun',
            '🎨 Prestasi di bidang seni, olahraga, dan akademik',
            '🌟 Puluhan piala dan penghargaan setiap tahunnya',
            '💪 Program pembinaan bakat berkelanjutan'
        ]
    },
    guru: {
        title: '👨‍🏫 Guru Profesional & Berdedikasi',
        icon: 'fas fa-chalkboard-teacher text-green-500',
        bgColor: 'bg-green-500',
        desc: 'Tim pengajar kami adalah para profesional yang tidak hanya cerdas, tetapi juga penuh kasih sayang. Mereka siap membimbing putra-putri Anda menjadi generasi unggul!',
        points: [
            '🎓 Guru bersertifikat dan berpengalaman',
            '🏅 Peraih 5 Besar Guru Inovatif Provinsi Jawa Timur',
            '💡 Menguasai metode pembelajaran modern dan digital',
            '❤️ Mendampingi siswa dengan penuh perhatian',
            '📚 Terus belajar dan mengembangkan diri'
        ]
    },
    aman: {
        title: '🛡️ Lingkungan Aman & Nyaman',
        icon: 'fas fa-shield-alt text-blue-500',
        bgColor: 'bg-blue-500',
        desc: 'Keamanan dan kenyamanan putra-putri Anda adalah prioritas kami. Sekolah kami dilengkapi dengan fasilitas terbaik untuk mendukung pembelajaran yang optimal!',
        points: [
            '🏫 Gedung terawat dengan ruang kelas nyaman dan bersih',
            '🌳 Lingkungan asri, sejuk, dan ramah anak',
            '🔒 Keamanan 24 jam dengan sistem pengawasan ketat',
            '🚑 Protokol kesehatan dan P3K selalu siaga',
            '🤝 Komunikasi aktif dengan orang tua siswa'
        ]
    },
    inovatif: {
        title: '💡 Pembelajaran Inovatif',
        icon: 'fas fa-lightbulb text-purple-500',
        bgColor: 'bg-purple-500',
        desc: 'Kami tidak hanya mengajar, tetapi menginspirasi! Dengan metode pembelajaran inovatif berbasis teknologi, siswa kami siap menghadapi masa depan digital dengan percaya diri.',
        points: [
            '🖥️ Pembelajaran berbasis teknologi dan digital',
            '🎮 Metode belajar menyenangkan dengan game edukatif',
            '🧪 Praktikum dan eksperimen sains interaktif',
            '🌐 Akses ke platform pembelajaran online',
            '🚀 Guru peraih penghargaan inovasi pembelajaran nasional'
        ]
    },
    ruangkelas: {
        title: '🏫 Ruang Kelas Nyaman',
        icon: 'fas fa-school text-blue-600',
        bgColor: 'bg-blue-600',
        desc: 'Belajar jadi lebih semangat di ruang kelas yang nyaman dan modern! Setiap kelas dilengkapi dengan fasilitas terbaik untuk mendukung proses pembelajaran yang efektif dan menyenangkan.',
        points: [
            '🪟 Ruangan terang dengan pencahayaan alami',
            '🪑 Meja dan kursi ergonomis untuk kenyamanan belajar',
            '❄️ Ventilasi udara yang baik dan sejuk',
            '📺 Dilengkapi dengan media pembelajaran modern',
            '🧹 Kebersihan terjaga dan lingkungan kondusif'
        ]
    },
    uks: {
        title: '🏥 Ruang UKS Lengkap',
        icon: 'fas fa-user-nurse text-green-600',
        bgColor: 'bg-green-600',
        desc: 'Kesehatan putra-putri Anda adalah prioritas kami! Ruang UKS dilengkapi dengan peralatan medis lengkap dan petugas terlatih yang siap memberikan pertolongan pertama kapan saja.',
        points: [
            '💊 Obat-obatan lengkap dan berkualitas',
            '🛏️ Tempat tidur nyaman untuk istirahat',
            '🩺 Peralatan P3K standar kesehatan',
            '👨‍⚕️ Petugas UKS yang terlatih',
            '📋 Pemeriksaan kesehatan berkala'
        ]
    },
    labkomputer: {
        title: '💻 Lab Komputer Modern',
        icon: 'fas fa-desktop text-purple-600',
        bgColor: 'bg-purple-600',
        desc: 'Siap menghadapi era digital! Lab komputer kami dilengkapi dengan perangkat terbaru dan internet cepat, mempersiapkan siswa menguasai teknologi sejak dini.',
        points: [
            '🖥️ Komputer terbaru dengan spesifikasi tinggi',
            '🌐 Internet cepat dan stabil',
            '🎓 Software edukatif dan aplikasi pembelajaran',
            '👨‍💻 Guru komputer bersertifikat',
            '🔒 Sistem keamanan dan pengawasan internet'
        ]
    },
    kamarmandi: {
        title: '🚿 Kamar Mandi Bersih',
        icon: 'fas fa-restroom text-cyan-600',
        bgColor: 'bg-cyan-600',
        desc: 'Kebersihan adalah cerminan kesehatan! Kamar mandi sekolah kami selalu terjaga kebersihannya dengan sistem sanitasi yang baik dan perawatan rutin setiap hari.',
        points: [
            '✨ Dibersihkan setiap hari',
            '💧 Air bersih lancar',
            '🧼 Sabun dan perlengkapan mandi tersedia',
            '🚽 Toilet duduk dan jongkok modern',
            '🌬️ Tidak berbau dan sirkulasi udara baik'
        ]
    },
    kantin: {
        title: '🍽️ Kantin Sehat',
        icon: 'fas fa-utensils text-orange-600',
        bgColor: 'bg-orange-600',
        desc: 'Makanan bergizi untuk tumbuh kembang optimal! Kantin sekolah kami menyediakan jajanan sehat, bersih, dan lezat dengan harga terjangkau untuk semua siswa.',
        points: [
            '🥗 Menu makanan sehat dan bergizi',
            '🧼 Kebersihan terjaga dengan standar tinggi',
            '💰 Harga terjangkau untuk kantong pelajar',
            '👩‍🍳 Penjual kantin terlatih dan ramah',
            '🚫 Bebas dari jajanan berbahaya'
        ]
    },
    ruangkantor: {
        title: '🏢 Ruang Kantor Tertata',
        icon: 'fas fa-briefcase text-gray-600',
        bgColor: 'bg-gray-600',
        desc: 'Administrasi sekolah yang rapi dan profesional! Ruang kantor kami dilengkapi dengan sistem digital untuk melayani kebutuhan orang tua dan siswa dengan cepat dan efisien.',
        points: [
            '📁 Sistem administrasi digital dan terorganisir',
            '👔 Staf yang ramah dan profesional',
            '🕐 Jam pelayanan yang fleksibel',
            '💼 Ruang tunggu nyaman untuk orang tua',
            '📞 Komunikasi responsif dan transparan'
        ]
    },
    drumband: {
        title: '🥁 Drumband Berprestasi',
        icon: 'fas fa-drum text-red-600',
        bgColor: 'bg-red-600',
        desc: 'Raih impianmu jadi pemain drumband profesional! Tim drumband SDN Candimulyo 01 adalah yang terbaik, sering juara di berbagai kompetisi dan tampil di acara-acara besar.',
        points: [
            '🏆 Tim berprestasi tingkat kabupaten dan provinsi',
            '🎵 Pelatih berpengalaman dan profesional',
            '🎺 Alat musik lengkap dan berkualitas',
            '🎪 Kesempatan tampil di event besar',
            '🤝 Melatih kerjasama dan disiplin'
        ]
    },
    senitari: {
        title: '💃 Seni Tari Tradisional & Modern',
        icon: 'fas fa-music text-pink-600',
        bgColor: 'bg-pink-600',
        desc: 'Ekspresikan dirimu lewat tarian! Dari tari tradisional hingga modern, siswa kami belajar mengembangkan bakat seni dengan bimbingan guru tari profesional.',
        points: [
            '🎭 Ragam tarian tradisional dan kontemporer',
            '👗 Kostum tari lengkap dan indah',
            '🏅 Sering tampil dan meraih juara',
            '🎨 Mengembangkan kreativitas dan kepercayaan diri',
            '🌟 Pelatih tari bersertifikat'
        ]
    },
    hadroh: {
        title: '🥁 Hadroh Islami',
        icon: 'fas fa-mosque text-green-700',
        bgColor: 'bg-green-700',
        desc: 'Perkuat iman sambil mengasah bakat musik Islami! Hadroh mengajarkan nilai-nilai agama melalui seni rebana yang indah dan menggugah hati.',
        points: [
            '☪️ Memperdalam nilai-nilai Islami',
            '🎶 Musik rebana yang merdu dan harmonis',
            '🕌 Tampil di acara keagamaan',
            '👥 Membangun ukhuwah dan kebersamaan',
            '📿 Guru pembimbing Islami berpengalaman'
        ]
    },
    pramuka: {
        title: '⚜️ Pramuka Mandiri & Tangguh',
        icon: 'fas fa-campground text-amber-700',
        bgColor: 'bg-amber-700',
        desc: 'Jadilah pemimpin masa depan! Pramuka melatih kemandirian, kepemimpinan, dan kecintaan pada alam. Siap menjadi generasi tangguh dan berakhlak mulia.',
        points: [
            '🏕️ Kegiatan outdoor dan camping seru',
            '🎖️ Pembinaan karakter dan kepemimpinan',
            '🧭 Belajar survival dan keterampilan hidup',
            '🏆 Tim pramuka berprestasi',
            '👨‍🏫 Pembina Pramuka bersertifikat nasional'
        ]
    },
    btq: {
        title: '📖 Baca Tulis Al-Quran (BTQ)',
        icon: 'fas fa-book-quran text-teal-700',
        bgColor: 'bg-teal-700',
        desc: 'Kuatkan fondasi agama sejak dini! Program BTQ membantu siswa membaca Al-Quran dengan tartil dan memahami maknanya, membentuk generasi Qurani yang berakhlak mulia.',
        points: [
            '📚 Metode pembelajaran Tahsin dan Tahfidz',
            '🕋 Guru Quran bersanad dan berpengalaman',
            '🎯 Target hafalan juz 30 untuk lulusan',
            '🏅 Wisuda tahfidz setiap tahun',
            '❤️ Menumbuhkan kecintaan pada Al-Quran'
        ]
    },
    komputer_ekskul: {
        title: '💻 Komputer & Coding',
        icon: 'fas fa-laptop-code text-blue-700',
        bgColor: 'bg-blue-700',
        desc: 'Jadi programmer cilik masa depan! Pelajari coding, desain grafis, dan teknologi terkini. Persiapkan diri jadi generasi digital yang mahir teknologi.',
        points: [
            '⌨️ Belajar coding dan pemrograman dasar',
            '🎨 Desain grafis dan multimedia',
            '🤖 Pengenalan AI dan robotika sederhana',
            '🖥️ Lab komputer modern dengan internet',
            '🏆 Ikut kompetisi IT tingkat pelajar'
        ]
    },
    voli: {
        title: '🏐 Voli Prestasi',
        icon: 'fas fa-volleyball-ball text-orange-600',
        bgColor: 'bg-orange-600',
        desc: 'Jadi atlet voli handal! Tim voli SDN Candimulyo 01 adalah juara sejati. Latihan rutin dengan pelatih berlisensi membentuk fisik kuat dan mental pemenang.',
        points: [
            '🏅 Tim voli juara tingkat kabupaten',
            '🏋️ Latihan fisik dan teknik profesional',
            '👨‍🏫 Pelatih voli berlisensi nasional',
            '🏐 Lapangan dan peralatan lengkap',
            '💪 Membentuk jiwa sportif dan pantang menyerah'
        ]
    }
};

function openHighlightModal(type) {
    const data = highlightData[type];
    document.getElementById('highlight-title').textContent = data.title;
    document.getElementById('highlight-icon').className = data.icon + ' text-5xl md:text-6xl mb-4 relative z-10';
    document.getElementById('highlight-bg').className = 'absolute inset-0 opacity-10 ' + data.bgColor;
    document.getElementById('highlight-desc').textContent = data.desc;

    // Generate points
    const pointsContainer = document.getElementById('highlight-points');
    pointsContainer.innerHTML = '';
    data.points.forEach(point => {
        const div = document.createElement('div');
        div.className = 'flex items-start gap-3 text-gray-700';
        div.innerHTML = `
            <i class="fas fa-check-circle text-green-500 mt-1 flex-shrink-0"></i>
            <span class="text-sm md:text-base">${point}</span>
        `;
        pointsContainer.appendChild(div);
    });

    highlightModal.classList.remove('hidden');
    setTimeout(() => {
        highlightModalContent.classList.remove('scale-90', 'opacity-0');
        highlightModalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeHighlightModal() {
    highlightModalContent.classList.remove('scale-100', 'opacity-100');
    highlightModalContent.classList.add('scale-90', 'opacity-0');
    setTimeout(() => {
        highlightModal.classList.add('hidden');
    }, 300);
}

// COMPLAINT MODAL LOGIC
const compModal = document.getElementById('complaint-modal');
const compModalContent = document.getElementById('comp-modal-content');

function openComplaintModal() {
    if (compModal && compModalContent) {
        compModal.classList.remove('hidden');
        setTimeout(() => {
            compModal.classList.add('show');
            compModalContent.classList.remove('scale-90', 'opacity-0');
            compModalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    }
}

function closeComplaintModal() {
    if (compModal && compModalContent) {
        compModal.classList.remove('show');
        compModalContent.classList.remove('scale-100', 'opacity-100');
        compModalContent.classList.add('scale-90', 'opacity-0');
        setTimeout(() => compModal.classList.add('hidden'), 300);
    }
}

// LOGIKA PENGADUAN HALAMAN UTAMA (INLINE)
const anonimCheckbox = document.getElementById('is_anonim');
const namaPelaporInput = document.getElementById('nama_pelapor');

if (anonimCheckbox && namaPelaporInput) {
    anonimCheckbox.addEventListener('change', () => {
        if (anonimCheckbox.checked) {
            namaPelaporInput.value = 'Anonim';
            namaPelaporInput.disabled = true;
            namaPelaporInput.classList.add('bg-gray-100', 'text-gray-400');
        } else {
            namaPelaporInput.value = '';
            namaPelaporInput.disabled = false;
            namaPelaporInput.classList.remove('bg-gray-100', 'text-gray-400');
        }
    });
}

function submitComplaint(event) {
    event.preventDefault();

    const btnKirim = document.getElementById('comp-btn-kirim');
    const btnLoading = document.getElementById('comp-btn-loading');

    if (btnKirim && btnLoading) {
        btnKirim.classList.add('hidden');
        btnLoading.classList.remove('hidden');
    }

    const isAnonim = anonimCheckbox ? anonimCheckbox.checked : false;
    const namaPelapor = isAnonim ? 'Anonim' : (document.getElementById('nama_pelapor') ? document.getElementById('nama_pelapor').value : 'Anonim');
    const statusPelapor = document.getElementById('status_pelapor') ? document.getElementById('status_pelapor').value : '-';
    const kategori = document.getElementById('kategori_pengaduan') ? document.getElementById('kategori_pengaduan').value : '-';
    const judul = document.getElementById('judul_pengaduan') ? document.getElementById('judul_pengaduan').value : '-';
    const isi = document.getElementById('isi_pengaduan') ? document.getElementById('isi_pengaduan').value : '-';
    const noHp = document.getElementById('comp_no_hp') ? document.getElementById('comp_no_hp').value : '-';

    const formData = new FormData();
    formData.append('type', 'pengaduan');
    formData.append('nama_pelapor', namaPelapor);
    formData.append('status_pelapor', statusPelapor);
    formData.append('kategori_pengaduan', kategori);
    formData.append('judul_pengaduan', judul);
    formData.append('isi_pengaduan', isi);
    formData.append('no_hp', noHp);

    fetch(scriptURL, { method: 'POST', body: formData })
        .then(response => {
            console.log('Complaint Success!', response);
            redirectToWhatsapp();
        })
        .catch(error => {
            console.error('Complaint Error!', error.message);
            redirectToWhatsapp();
        })
        .finally(() => {
            const form = document.getElementById('pengaduanForm');
            if (form) form.reset();
            
            if (anonimCheckbox && anonimCheckbox.checked) {
                if (namaPelaporInput) {
                    namaPelaporInput.disabled = false;
                    namaPelaporInput.classList.remove('bg-gray-100', 'text-gray-400');
                }
            }
            if (btnKirim && btnLoading) {
                btnKirim.classList.remove('hidden');
                btnLoading.classList.add('hidden');
            }
        });

    function redirectToWhatsapp() {
        const message = `*LAYANAN PENGADUAN SDN CANDIMULYO 01*%0A%0A` +
            `Halo Kepala Sekolah, saya ingin mengajukan pengaduan/saran:%0A` +
            `------------------------------------------%0A` +
            `👤 *Nama Pelapor*: ${namaPelapor}%0A` +
            `👥 *Status*: ${statusPelapor}%0A` +
            `📂 *Kategori*: ${kategori}%0A` +
            `📌 *Judul*: ${judul}%0A` +
            `📝 *Isi Pengaduan*: ${isi}%0A` +
            `📱 *No HP*: ${noHp}%0A` +
            `------------------------------------------%0A` +
            `Mohon tindak lanjutnya. Terima kasih.`;

        // Direct ke Kepala Sekolah (Pak Jumadi)
        window.open(`https://wa.me/6281335283559?text=${message}`, '_blank');
    }
}

// LOGIKA PENGADUAN MODAL POP-UP (NEW)
const popAnonimCheckbox = document.getElementById('pop_is_anonim');
const popNamaPelaporInput = document.getElementById('pop_nama_pelapor');

if (popAnonimCheckbox && popNamaPelaporInput) {
    popAnonimCheckbox.addEventListener('change', () => {
        if (popAnonimCheckbox.checked) {
            popNamaPelaporInput.value = 'Anonim';
            popNamaPelaporInput.disabled = true;
            popNamaPelaporInput.classList.add('bg-gray-100', 'text-gray-400');
        } else {
            popNamaPelaporInput.value = '';
            popNamaPelaporInput.disabled = false;
            popNamaPelaporInput.classList.remove('bg-gray-100', 'text-gray-400');
        }
    });
}

function submitPopComplaint(event) {
    event.preventDefault();

    const btnKirim = document.getElementById('pop-comp-btn-kirim');
    const btnLoading = document.getElementById('pop-comp-btn-loading');

    if (btnKirim && btnLoading) {
        btnKirim.classList.add('hidden');
        btnLoading.classList.remove('hidden');
    }

    const isAnonim = popAnonimCheckbox ? popAnonimCheckbox.checked : false;
    const namaPelapor = isAnonim ? 'Anonim' : (document.getElementById('pop_nama_pelapor') ? document.getElementById('pop_nama_pelapor').value : 'Anonim');
    const statusPelapor = document.getElementById('pop_status_pelapor') ? document.getElementById('pop_status_pelapor').value : '-';
    const kategori = document.getElementById('pop_kategori_pengaduan') ? document.getElementById('pop_kategori_pengaduan').value : '-';
    const judul = document.getElementById('pop_judul_pengaduan') ? document.getElementById('pop_judul_pengaduan').value : '-';
    const isi = document.getElementById('pop_isi_pengaduan') ? document.getElementById('pop_isi_pengaduan').value : '-';
    const noHp = document.getElementById('pop_comp_no_hp') ? document.getElementById('pop_comp_no_hp').value : '-';

    const formData = new FormData();
    formData.append('type', 'pengaduan');
    formData.append('nama_pelapor', namaPelapor);
    formData.append('status_pelapor', statusPelapor);
    formData.append('kategori_pengaduan', kategori);
    formData.append('judul_pengaduan', judul);
    formData.append('isi_pengaduan', isi);
    formData.append('no_hp', noHp);

    fetch(scriptURL, { method: 'POST', body: formData })
        .then(response => {
            console.log('Pop Complaint Success!', response);
            redirectToWhatsapp();
        })
        .catch(error => {
            console.error('Pop Complaint Error!', error.message);
            redirectToWhatsapp();
        })
        .finally(() => {
            const form = document.getElementById('popPengaduanForm');
            if (form) form.reset();
            
            if (popAnonimCheckbox && popAnonimCheckbox.checked) {
                if (popNamaPelaporInput) {
                    popNamaPelaporInput.disabled = false;
                    popNamaPelaporInput.classList.remove('bg-gray-100', 'text-gray-400');
                }
            }
            if (btnKirim && btnLoading) {
                btnKirim.classList.remove('hidden');
                btnLoading.classList.add('hidden');
            }
            closeComplaintModal();
        });

    function redirectToWhatsapp() {
        const message = `*LAYANAN PENGADUAN SDN CANDIMULYO 01*%0A%0A` +
            `Halo Kepala Sekolah, saya ingin mengajukan pengaduan/saran:%0A` +
            `------------------------------------------%0A` +
            `👤 *Nama Pelapor*: ${namaPelapor}%0A` +
            `👥 *Status*: ${statusPelapor}%0A` +
            `📂 *Kategori*: ${kategori}%0A` +
            `📌 *Judul*: ${judul}%0A` +
            `📝 *Isi Pengaduan*: ${isi}%0A` +
            `📱 *No HP*: ${noHp}%0A` +
            `------------------------------------------%0A` +
            `Mohon tindak lanjutnya. Terima kasih.`;

        // Direct ke Kepala Sekolah (Pak Jumadi)
        window.open(`https://wa.me/6281335283559?text=${message}`, '_blank');
    }
}

// Close modals on escape key
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        closeModal();
        closeAchievementModal();
        closeComplaintModal();
    }
});

// Back to Top Logic
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (backToTopBtn) {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
        } else {
            backToTopBtn.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
        }
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// --- KEGIATAN SEKOLAH SLIDER LOGIC (UPDATED FOR 2 GRID) ---
let kegiatanIndex = 0;
const kegiatanSlider = document.getElementById('kegiatan-slider');
const kegiatanIndicatorsContainer = document.getElementById('kegiatan-indicators');
const totalKegiatanItems = kegiatanSlider ? kegiatanSlider.children.length : 0;

// Initialize Indicators Dynamically
function initKegiatanIndicators() {
    if (kegiatanIndicatorsContainer) {
        kegiatanIndicatorsContainer.innerHTML = '';
        for (let i = 0; i < totalKegiatanItems; i++) {
            const dot = document.createElement('button');
            dot.className = `w-2 h-2 rounded-full transition indicator-dot flex-shrink-0 ${i === 0 ? 'bg-white w-4' : 'bg-white/50 hover:bg-white'}`;
            dot.onclick = () => setKegiatanSlide(i);
            kegiatanIndicatorsContainer.appendChild(dot);
        }
    }
}
initKegiatanIndicators();

function moveKegiatanSlide(step) {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const visibleItems = isDesktop ? 2 : 1;
    const maxIndex = totalKegiatanItems - visibleItems;

    kegiatanIndex += step;

    if (kegiatanIndex > maxIndex) {
        kegiatanIndex = 0;
    } else if (kegiatanIndex < 0) {
        kegiatanIndex = maxIndex;
    }
    updateKegiatanSlider();
}

function setKegiatanSlide(index) {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const visibleItems = isDesktop ? 2 : 1;
    const maxIndex = totalKegiatanItems - visibleItems;

    if (index > maxIndex) index = maxIndex;

    kegiatanIndex = index;
    updateKegiatanSlider();
}

function updateKegiatanSlider() {
    if (kegiatanSlider) {
        const isDesktop = window.matchMedia("(min-width: 768px)").matches;
        const slidePercentage = isDesktop ? 50 : 100;
        const offset = -kegiatanIndex * slidePercentage;

        kegiatanSlider.style.transform = `translateX(${offset}%)`;

        // Update dots
        document.querySelectorAll('.indicator-dot').forEach((dot, idx) => {
            if (idx === kegiatanIndex) {
                dot.classList.add('bg-white', 'w-4');
                dot.classList.remove('bg-white/50', 'w-2');
            } else {
                dot.classList.remove('bg-white', 'w-4');
                dot.classList.add('bg-white/50', 'w-2');
            }
        });
    }
}

// Auto slide for Kegiatan
setInterval(() => {
    moveKegiatanSlide(1);
}, 5000);

window.addEventListener('resize', () => {
    updateKegiatanSlider();
});

// --- DARK / LIGHT THEME TOGGLE ---
function initTheme() {
    const theme = localStorage.getItem('theme');
    const isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    updateThemeIcons(isDark);
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcons(isDark);
}

function updateThemeIcons(isDark) {
    const desktopIcon = document.querySelector('#dark-mode-toggle-desktop i');
    const mobileIcon = document.querySelector('#dark-mode-toggle-mobile i');
    
    if (isDark) {
        if (desktopIcon) {
            desktopIcon.className = 'fas fa-sun text-yellow-400 text-xl';
        }
        if (mobileIcon) {
            mobileIcon.className = 'fas fa-sun text-yellow-400 text-xl md:text-2xl';
        }
    } else {
        if (desktopIcon) {
            desktopIcon.className = 'fas fa-moon text-gray-600 text-xl';
        }
        if (mobileIcon) {
            mobileIcon.className = 'fas fa-moon text-gray-600 text-xl md:text-2xl';
        }
    }
}

// Initialize theme icons state on script load
initTheme();

// Function to request location and open WhatsApp Chat for Operator
function chatOperatorWithLocation(event) {
    if (event) event.preventDefault();

    const operatorNumber = '6285730945687'; // Nomor baru Pak Mushthofa
    const baseMessage = 'Halo Operator SDN Candimulyo 01, saya memerlukan bantuan untuk pengisian formulir pengaduan.';

    // Check if geolocation is supported
    if ('geolocation' in navigator) {
        // Request location
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const locationUrl = `https://www.google.com/maps?q=${lat},${lng}`;
                const fullMessage = `${baseMessage}\n\n📍 Lokasi saya saat ini:\n${locationUrl}`;
                const waUrl = `https://wa.me/${operatorNumber}?text=${encodeURIComponent(fullMessage)}`;
                window.open(waUrl, '_blank');
            },
            (error) => {
                console.warn('Geolocation error:', error);
                // Fallback: send message without location
                const waUrl = `https://wa.me/${operatorNumber}?text=${encodeURIComponent(baseMessage)}`;
                window.open(waUrl, '_blank');
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    } else {
        // Geolocation not supported: fallback
        const waUrl = `https://wa.me/${operatorNumber}?text=${encodeURIComponent(baseMessage)}`;
        window.open(waUrl, '_blank');
    }
}
