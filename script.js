const CONFIG_GAMBAR = {
    fotoAgung: "agung.png",               
    logoYumnaGarage: "yumna.png"   
};

const heroPhoto = document.getElementById('heroPhotoPreview');
const aboutPhoto = document.getElementById('aboutPhotoPreview');
const garageLogo = document.getElementById('garageLogoPreview');

if (heroPhoto) heroPhoto.src = CONFIG_GAMBAR.fotoAgung;
if (aboutPhoto) aboutPhoto.src = CONFIG_GAMBAR.fotoAgung;
if (garageLogo) garageLogo.src = CONFIG_GAMBAR.logoYumnaGarage;

if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

function showToast(msg) {
    const toastBox = document.getElementById('toastBox');
    const toastMsg = document.getElementById('toastMessage');
    toastMsg.textContent = msg;
    toastBox.classList.remove('translate-y-24', 'opacity-0');
    setTimeout(() => {
        toastBox.classList.add('translate-y-24', 'opacity-0');
    }, 3200);
}

function copyContactEmail() {
    const email = 'kingagfox@gmail.com';
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Email Agung Setiyadi berhasil disalin!');
}

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

const projectsTrack = document.getElementById('projectsTrack');
document.getElementById('scrollLeftBtn').addEventListener('click', () => {
    projectsTrack.scrollBy({ left: -380, behavior: 'smooth' });
});
document.getElementById('scrollRightBtn').addEventListener('click', () => {
    projectsTrack.scrollBy({ left: 380, behavior: 'smooth' });
});
    
function openProjectModal(title, desc, tags) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDesc').textContent = desc;
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = tags.map(t =>
        `<span class="px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-limeNeon">${t}</span>`
    ).join('');
    const modal = document.getElementById('projectModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

const cursor = document.getElementById('customCursor');
if (cursor) {
    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', () => cursor.classList.add('active'));
        card.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
}

const canvas = document.getElementById('dotTextCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const wrapper = document.getElementById('particleWrapper');

let particles = [];
let mouse = { x: -9999, y: -9999, radius: 90 };
let animationStarted = false;

function initDotParticles() {
    if (!canvas || !ctx || !wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const width = rect.width || 600;
    const height = rect.height || 350;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const offCanvas = document.createElement('canvas');
    offCanvas.width = Math.floor(width);
    offCanvas.height = Math.floor(height);
    const offCtx = offCanvas.getContext('2d');

    offCtx.fillStyle = '#ffffff';
    offCtx.textAlign = 'left';
    offCtx.textBaseline = 'middle';

    const fontSize = width < 420 ? Math.floor(width * 0.23) : Math.min(Math.floor(width * 0.21), 135);
    offCtx.font = `900 ${fontSize}px Anton, Impact, Arial Black, sans-serif`;

    const line1 = 'AGUNG';
    const line2 = 'SETIYADI';
    offCtx.fillText(line1, 8, height * 0.30);
    offCtx.fillText(line2, 8, height * 0.72);

    const imageData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height).data;
    particles = [];

    const gap = width < 480 ? 5 : 7;
    const dotRadius = width < 480 ? 1.8 : 2.3;

    for (let y = 0; y < offCanvas.height; y += gap) {
        for (let x = 0; x < offCanvas.width; x += gap) {
            const index = (Math.floor(y) * offCanvas.width + Math.floor(x)) * 4;
            if (imageData[index + 3] > 128) {
                particles.push({
                    originX: x,
                    originY: y,
                    x: x + (Math.random() - 0.5) * 40,
                    y: y + (Math.random() - 0.5) * 40,
                    vx: 0,
                    vy: 0,
                    radius: dotRadius,
                    isNeon: false
                });
            }
        }
    }
}

function animateParticles() {
    if (!canvas || !ctx || !wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            p.vx -= Math.cos(angle) * force * 6;
            p.vy -= Math.sin(angle) * force * 6;
            p.isNeon = true;
        } else {
            p.isNeon = false;
        }

        p.vx += (p.originX - p.x) * 0.08;
        p.vy += (p.originY - p.y) * 0.08;
        p.vx *= 0.82;
        p.vy *= 0.82;

        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isNeon ? '#c4ff00' : '#e5e5e5';
        ctx.fill();
    }

    requestAnimationFrame(animateParticles);
}

if (wrapper) {
    wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    wrapper.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    wrapper.addEventListener('touchmove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const touch = e.touches[0];
        mouse.x = touch.clientX - rect.left;
        mouse.y = touch.clientY - rect.top;
    }, { passive: true });

    wrapper.addEventListener('touchend', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });
}

window.addEventListener('resize', () => {
    initDotParticles();
});

function startParticleSystem() {
    initDotParticles();
    if (!animationStarted) {
        animationStarted = true;
        animateParticles();
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            initDotParticles();
        });
    }
}

startParticleSystem();