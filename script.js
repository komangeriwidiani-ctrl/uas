
const tahunEl = document.getElementById('tahun');
if (tahunEl) {
    tahunEl.textContent = new Date().getFullYear();
}


const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);


navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});


sections.forEach(section => section.classList.add('fade-init'));

function revealOnScroll() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            section.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);


const form = document.querySelector('#kontak form');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nama = document.getElementById('nama');
        const email = document.getElementById('email');
        const pesan = document.getElementById('pesan');

        let valid = true;
        let pesanError = '';

        if (nama.value.trim() === '') {
            valid = false;
            pesanError += 'Nama wajib diisi.\n';
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            valid = false;
            pesanError += 'Email tidak valid.\n';
        }

        if (pesan.value.trim() === '') {
            valid = false;
            pesanError += 'Pesan wajib diisi.\n';
        }

        if (!valid) {
            alert('Mohon periksa kembali form Anda:\n\n' + pesanError);
            return;
        }

        alert('Terima kasih, ' + nama.value + '! Pesan Anda berhasil terkirim.\n(Form ini masih demo, belum terhubung ke server)');
        form.reset();
    });
}


const galleryImages = document.querySelectorAll('.gallery-grid img');

const lightboxOverlay = document.createElement('div');
lightboxOverlay.id = 'lightboxOverlay';
lightboxOverlay.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    align-items: center;
    justify-content: center;
    z-index: 999;
    cursor: zoom-out;
`;
const lightboxImg = document.createElement('img');
lightboxImg.style.cssText = `
    max-width: 90%;
    max-height: 85%;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
`;
lightboxOverlay.appendChild(lightboxImg);
document.body.appendChild(lightboxOverlay);

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxOverlay.style.display = 'flex';
    });
});

lightboxOverlay.addEventListener('click', () => {
    lightboxOverlay.style.display = 'none';
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightboxOverlay.style.display = 'none';
    }
});