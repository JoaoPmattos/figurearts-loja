// ==========================================
// PÁGINA INICIAL
// ==========================================

// ==========================================
// 1. HERO SLIDER
// ==========================================
const SLIDE_TIME = 6000;
const heroSlidesEl = $('#heroSlides');
const heroDots = $('#heroDots');
const heroContent = $('.hero-content');
let heroIndex = 0;
let heroTimer;

heroSlides.forEach((slide, i) => {
    const bg = document.createElement('div');
    bg.className = `hero-slide ${i === 0 ? 'active' : ''}`;
    bg.style.backgroundImage = `url('${slide.image}')`;
    heroSlidesEl.appendChild(bg);

    const dot = document.createElement('button');
    dot.className = `hero-dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.innerHTML = '<span></span>';
    dot.addEventListener('click', () => goToSlide(i));
    heroDots.appendChild(dot);
});

heroDots.style.setProperty('--slide-time', `${SLIDE_TIME}ms`);

function setHeroText(slide) {
    $('#heroTag').textContent = slide.tag;
    $('#heroTitle').innerHTML = slide.title;
    $('#heroText').textContent = slide.text;
}

function goToSlide(index) {
    const bgs = $$('.hero-slide');
    const dots = $$('.hero-dot');
    bgs[heroIndex].classList.remove('active');
    dots[heroIndex].classList.remove('active');

    heroIndex = (index + bgs.length) % bgs.length;
    bgs[heroIndex].classList.add('active');
    dots[heroIndex].classList.add('active');

    heroContent.classList.add('is-changing');
    setTimeout(() => {
        setHeroText(heroSlides[heroIndex]);
        heroContent.classList.remove('is-changing');
    }, 450);

    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToSlide(heroIndex + 1), SLIDE_TIME);
}

// Swipe no celular
let touchStartX = 0;
const hero = $('.hero');
hero.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
hero.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 60) goToSlide(heroIndex + (diff < 0 ? 1 : -1));
});

// Trava a altura do título e do texto no maior slide,
// assim os botões e os indicadores não "pulam" ao trocar de slide
function lockHeroHeights() {
    const fields = [$('#heroTitle'), $('#heroText')];
    fields.forEach(el => { el.style.minHeight = ''; });

    const max = fields.map(() => 0);
    heroSlides.forEach(slide => {
        setHeroText(slide);
        fields.forEach((el, i) => { max[i] = Math.max(max[i], el.offsetHeight); });
    });

    fields.forEach((el, i) => { el.style.minHeight = `${max[i]}px`; });
    setHeroText(heroSlides[heroIndex]);
}

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(lockHeroHeights, 150);
});

lockHeroHeights();
document.fonts.ready.then(lockHeroHeights);
heroTimer = setInterval(() => goToSlide(heroIndex + 1), SLIDE_TIME);

// ==========================================
// 2. CONTADORES ANIMADOS
// ==========================================
function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

$$('[data-count]').forEach(el => counterObserver.observe(el));

// ==========================================
// 3. CARROSSEL DE DESTAQUES
// ==========================================
const track = $('#productsTrack');
const prevBtn = $('#prevBtn');
const nextBtn = $('#nextBtn');
const progressBar = $('#carouselProgress');

products.filter(p => p.featured).forEach((p, i) => {
    const card = createProductCard(p);
    card.style.setProperty('--d', `${Math.min(i, 3) * 0.1}s`);
    track.appendChild(card);
});
observeReveal(track);

function cardStep() {
    const card = $('.product-card', track);
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
}

function updateCarousel() {
    const max = track.scrollWidth - track.clientWidth;
    const visible = track.clientWidth / track.scrollWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;

    progressBar.style.width = `${visible * 100}%`;
    progressBar.style.transform = `translateX(${progress * (1 / visible - 1) * 100}%)`;

    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= max - 4;
}

prevBtn.addEventListener('click', () => track.scrollBy({ left: -cardStep() }));
nextBtn.addEventListener('click', () => track.scrollBy({ left: cardStep() }));
track.addEventListener('scroll', updateCarousel, { passive: true });
window.addEventListener('resize', updateCarousel);
updateCarousel();

// ==========================================
// 4. CONTAGEM REGRESSIVA DA PRÉ-VENDA
// ==========================================
const countdownEl = $('#countdown');

// Encerra no próximo domingo às 23:59 (renova toda semana)
function nextDeadline() {
    const date = new Date();
    date.setDate(date.getDate() + ((7 - date.getDay()) % 7 || 7));
    date.setHours(23, 59, 59, 0);
    return date;
}

let deadline = nextDeadline();

function updateCountdown() {
    let diff = deadline - Date.now();
    if (diff <= 0) {
        deadline = nextDeadline();
        diff = deadline - Date.now();
    }

    const units = {
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff / 3600000) % 24,
        minutes: Math.floor(diff / 60000) % 60,
        seconds: Math.floor(diff / 1000) % 60
    };

    Object.entries(units).forEach(([unit, value]) => {
        $(`[data-unit="${unit}"]`, countdownEl).textContent = String(value).padStart(2, '0');
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 5. FAQ — mantém só uma pergunta aberta
// ==========================================
const faqItems = $$('.faq details');
faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
        if (item.open) faqItems.forEach(other => { if (other !== item) other.open = false; });
    });
});

// ==========================================
// 6. MENU ATIVO CONFORME A SEÇÃO (scroll-spy)
// ==========================================
const navLinks = $$('.nav-links a');
const spySections = navLinks
    .map(link => link.getAttribute('href'))
    .filter(href => href.startsWith('#'))
    .map(href => $(href));

function updateActiveLink() {
    const line = header.offsetHeight + window.innerHeight * 0.3;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    // seção que está cruzando a linha de referência (ou a última, no fim da página)
    let current = atBottom
        ? spySections[spySections.length - 1]
        : spySections.find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top <= line && rect.bottom > line;
        });

    // acima da primeira seção do menu, "Início" fica ativo
    if (!current && spySections[0].getBoundingClientRect().top > line) current = 'home';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isActive = current === 'home' ? href === 'index.html' :current && href === `#${current.id}`;
        link.classList.toggle('active', Boolean(isActive));
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();

// ==========================================
// 7. FORMULÁRIOS
// ==========================================
$('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    const message = `Olá! Meu nome é ${form.name.value}.\nAssunto: ${form.subject.value}\n\n${form.message.value}`;
    window.open(whatsappLink(message), '_blank', 'noopener');
    showToast('Abrindo o WhatsApp...', 'fa-paper-plane');
    form.reset();
});

$('#newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    e.currentTarget.reset();
    showToast('Inscrição confirmada! Fique de olho no seu e-mail.', 'fa-envelope-circle-check');
});
