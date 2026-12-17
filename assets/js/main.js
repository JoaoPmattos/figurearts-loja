// ==========================================
// FUNÇÕES COMPARTILHADAS (todas as páginas)
// ==========================================

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const formatBRL = value => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const getProduct = id => products.find(p => p.id === Number(id));

const whatsappLink = message => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;

const storage = {
    get(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch { /* modo privado: segue sem salvar */ }
    }
};

// ==========================================
// 1. TOAST (notificações)
// ==========================================
function showToast(message, icon = 'fa-check') {
    const stack = $('#toastStack');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    stack.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('is-leaving');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 2800);
}

// ==========================================
// 2. OVERLAY + PAINÉIS LATERAIS
// ==========================================
const overlay = $('#overlay');
const panels = new Set();

function openPanel(panel) {
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    panels.add(panel);
    overlay.classList.add('is-visible');
    document.body.classList.add('no-scroll');
}

function closePanel(panel) {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    panels.delete(panel);
    if (!panels.size) {
        overlay.classList.remove('is-visible');
        document.body.classList.remove('no-scroll');
    }
}

function closeAllPanels() {
    [...panels].forEach(closePanel);
    closeQuickView();
    const menuToggle = $('#menuToggle');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
}

overlay.addEventListener('click', closeAllPanels);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllPanels();
});

// ==========================================
// 3. HEADER, MENU MOBILE E BUSCA
// ==========================================
const header = $('#header');
const backTop = $('#backTop');

function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    backTop.classList.toggle('is-visible', y > 700);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
backTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

const mobileMenu = $('#mobileMenu');
$('#menuToggle').addEventListener('click', e => {
    e.currentTarget.setAttribute('aria-expanded', 'true');
    openPanel(mobileMenu);
});
$$('[data-close-menu]').forEach(el => el.addEventListener('click', () => {
    closePanel(mobileMenu);
    $('#menuToggle').setAttribute('aria-expanded', 'false');
}));

const searchToggle = $('#searchToggle');
const searchBar = $('#searchBar');
if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
        const isOpen = searchBar.classList.toggle('is-open');
        header.classList.add('is-scrolled');
        if (isOpen) setTimeout(() => $('input', searchBar).focus(), 300);
    });
}

// Links de WhatsApp montados a partir do atributo data-whatsapp
$$('[data-whatsapp]').forEach(el => {
    el.href = whatsappLink(el.dataset.whatsapp);
});

// Mostra a dica do botão flutuante uma vez, alguns segundos após carregar
const whatsappFloat = $('.whatsapp-float');
setTimeout(() => {
    whatsappFloat.classList.add('show-tip');
    setTimeout(() => whatsappFloat.classList.remove('show-tip'), 4000);
}, 3500);

$$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// ==========================================
// 4. FAVORITOS
// ==========================================
let favorites = storage.get('fa-favorites', []);

function updateFavCount() {
    const counter = $('#favCount');
    counter.textContent = favorites.length;
    counter.classList.toggle('has-items', favorites.length > 0);
}

function toggleFavorite(id, button) {
    const isFav = favorites.includes(id);
    favorites = isFav ? favorites.filter(f => f !== id) : [...favorites, id];
    storage.set('fa-favorites', favorites);
    updateFavCount();

    $$(`.pc-fav[data-id="${id}"]`).forEach(btn => {
        btn.classList.toggle('is-active', !isFav);
        btn.innerHTML = `<i class="fa-${!isFav ? 'solid' : 'regular'} fa-heart"></i>`;
    });

    showToast(isFav ? 'Removido dos favoritos' : 'Adicionado aos favoritos', isFav ? 'fa-heart-crack' : 'fa-heart');
}

$('#favBtn').addEventListener('click', () => {
    showToast(favorites.length ? `Você tem ${favorites.length} peça(s) favoritada(s)` : 'Toque no ♥ dos produtos para favoritar', 'fa-heart');
});

// ==========================================
// 5. CARRINHO
// ==========================================
const FREE_SHIPPING = 2000;
let cart = storage.get('fa-cart', []);
const cartDrawer = $('#cartDrawer');

function saveCart() {
    storage.set('fa-cart', cart);
    renderCart();
}

function addToCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });
    saveCart();

    const counter = $('#cartCount');
    counter.classList.remove('bump');
    void counter.offsetWidth;
    counter.classList.add('bump');

    showToast(`<strong>${getProduct(id).name}</strong> foi para o carrinho`, 'fa-bag-shopping');
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
}

function renderCart() {
    const list = $('#cartItems');
    const foot = $('#cartFoot');
    const shipping = $('#freeShipping');
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const total = cart.reduce((sum, i) => sum + getProduct(i.id).price * i.qty, 0);

    const counter = $('#cartCount');
    counter.textContent = count;
    counter.classList.toggle('has-items', count > 0);

    if (!cart.length) {
        list.innerHTML = `
            <li class="cart-empty">
                <i class="fa-solid fa-bag-shopping"></i>
                <strong>Seu carrinho está vazio</strong>
                <p>Que tal começar pelos destaques da semana?</p>
                <a href="colecao.html" class="btn btn--primary btn--sm">Explorar coleção</a>
            </li>`;
        foot.innerHTML = '';
        shipping.innerHTML = `Frete grátis em compras acima de <strong>${formatBRL(FREE_SHIPPING)}</strong>`;
        return;
    }

    const missing = FREE_SHIPPING - total;
    const percent = Math.min(100, (total / FREE_SHIPPING) * 100);
    shipping.innerHTML = `
        ${missing > 0 ? `Faltam <strong>${formatBRL(missing)}</strong> para o frete grátis` : '<strong>Parabéns!</strong> Você ganhou frete grátis 🎉'}
        <div class="bar"><span style="width:${percent}%"></span></div>`;

    list.innerHTML = cart.map(item => {
        const p = getProduct(item.id);
        return `
            <li class="cart-item">
                <img src="${p.images[0]}" alt="${p.name}">
                <div>
                    <h4>${p.name}</h4>
                    <span class="price">${formatBRL(p.price)}</span>
                    <div class="qty">
                        <button data-qty="-1" data-id="${p.id}" aria-label="Diminuir">−</button>
                        <span>${item.qty}</span>
                        <button data-qty="1" data-id="${p.id}" aria-label="Aumentar">+</button>
                    </div>
                </div>
                <button class="cart-remove" data-remove="${p.id}" aria-label="Remover"><i class="fa-regular fa-trash-can"></i></button>
            </li>`;
    }).join('');

    const message = 'Olá! Quero finalizar meu pedido:\n' +
        cart.map(i => `• ${i.qty}x ${getProduct(i.id).name}`).join('\n') +
        `\nTotal: ${formatBRL(total)}`;

    foot.innerHTML = `
        <div class="summary-line"><span>Subtotal</span><span>${formatBRL(total)}</span></div>
        <div class="summary-line"><span>No Pix (5% off)</span><span>${formatBRL(total * (1 - STORE.pixDiscount))}</span></div>
        <div class="summary-line total"><span>Total</span><strong>${formatBRL(total)}</strong></div>
        <small class="summary-line">ou ${STORE.installments}x de ${formatBRL(total / STORE.installments)} sem juros</small>
        <button class="btn btn--primary btn--block btn--lg" id="checkoutBtn"><i class="fa-solid fa-lock"></i> Finalizar compra</button>
        <a class="btn btn--whatsapp btn--block" href="${whatsappLink(message)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Comprar pelo WhatsApp</a>`;

    $('#checkoutBtn').addEventListener('click', () => showToast('Checkout em breve! Use o WhatsApp por enquanto.', 'fa-circle-info'));
}

$('#cartItems').addEventListener('click', e => {
    const qtyBtn = e.target.closest('[data-qty]');
    const removeBtn = e.target.closest('[data-remove]');
    if (qtyBtn) changeQty(Number(qtyBtn.dataset.id), Number(qtyBtn.dataset.qty));
    if (removeBtn) {
        cart = cart.filter(i => i.id !== Number(removeBtn.dataset.remove));
        saveCart();
    }
});

$('#cartBtn').addEventListener('click', () => openPanel(cartDrawer));
$$('[data-close-cart]').forEach(el => el.addEventListener('click', () => closePanel(cartDrawer)));

// ==========================================
// 6. CARD DE PRODUTO
// ==========================================
const MAX_THUMBS = 5;
const failedImages = new Set();

function priceHTML(p) {
    return `
        ${p.oldPrice ? `<span class="pc-old">${formatBRL(p.oldPrice)}</span>` : ''}
        <strong>${formatBRL(p.price)}</strong>
        <small>ou ${STORE.installments}x de ${formatBRL(p.price / STORE.installments)} sem juros</small>
        <small class="pc-pix">${formatBRL(p.price * (1 - STORE.pixDiscount))} no Pix</small>`;
}

function starsHTML(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
        else if (rating >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        else html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
}

function thumbsHTML(images, limit) {
    const visible = limit ? images.slice(0, limit) : images;
    const rest = images.length - visible.length;
    return visible.map((src, i) => `
        <button class="pc-thumb ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Imagem ${i + 1}">
            <img src="${src}" alt="" loading="lazy">
        </button>`).join('') +
        (rest > 0 ? `<button class="pc-thumb-more" data-more aria-label="Ver mais imagens">+${rest}</button>` : '');
}

// Troca a imagem principal com um fade rápido
function swapImage(img, src) {
    if (img.getAttribute('src') === src) return;
    img.classList.add('is-fading');
    setTimeout(() => {
        img.src = src;
        img.classList.remove('is-fading');
    }, 150);
}

function createProductCard(p) {
    const isFav = favorites.includes(p.id);
    const card = document.createElement('article');
    card.className = 'product-card reveal';
    card.dataset.id = p.id;

    card.innerHTML = `
        <div class="pc-media">
            ${p.badge ? `<span class="badge badge--${p.badge}">${BADGES[p.badge]}</span>` : ''}
            <button class="pc-fav ${isFav ? 'is-active' : ''}" data-id="${p.id}" aria-label="Favoritar">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <img class="pc-img" src="${p.images[0]}" alt="${p.name}" loading="lazy">
            <div class="pc-actions">
                <button class="btn btn--primary btn--sm" data-add="${p.id}">
                    <i class="fa-solid fa-bag-shopping"></i> <span>${p.badge === 'preorder' ? 'Reservar' : 'Adicionar'}</span>
                </button>
                <button class="pc-quick" data-quick-view="${p.id}" aria-label="Visualização rápida"><i class="fa-regular fa-eye"></i></button>
            </div>
        </div>
        ${p.images.length > 1 ? `<div class="pc-thumbs">${thumbsHTML(p.images, MAX_THUMBS)}</div>` : ''}
        <div class="pc-info">
            <span class="pc-line">${p.line} · ${p.scale}</span>
            <h3 class="pc-title" data-quick-view="${p.id}">${p.name}</h3>
            <div class="pc-rating"><span class="stars">${starsHTML(p.rating)}</span> (${p.reviews})</div>
            <div class="pc-price">${priceHTML(p)}</div>
        </div>`;

    const mainImg = $('.pc-img', card);
    let thumbs = $$('.pc-thumb', card);

    // Se alguma foto sair do ar, o card pula para a próxima e esconde a miniatura
    thumbs.forEach(thumb => {
        $('img', thumb).addEventListener('error', () => {
            thumb.remove();
            thumbs = thumbs.filter(t => t !== thumb);
        });
    });
    mainImg.addEventListener('error', () => {
        const next = p.images.find(src => src !== mainImg.getAttribute('src') && !failedImages.has(src));
        failedImages.add(mainImg.getAttribute('src'));
        if (next) mainImg.src = next;
    });

    const activate = thumb => {
        swapImage(mainImg, p.images[thumb.dataset.index]);
        thumbs.forEach(t => t.classList.toggle('active', t === thumb));
    };

    // Desktop: troca no hover / Celular: troca no toque
    thumbs.forEach(thumb => {
        thumb.addEventListener('mouseenter', () => activate(thumb));
        thumb.addEventListener('click', () => activate(thumb));
    });

    // Ao sair do card volta para a primeira imagem
    card.addEventListener('mouseleave', () => {
        if (thumbs.length) activate(thumbs[0]);
    });

    const more = $('[data-more]', card);
    if (more) more.addEventListener('click', () => openQuickView(p.id));

    $('.pc-fav', card).addEventListener('click', e => toggleFavorite(p.id, e.currentTarget));

    return card;
}

// Botões "adicionar" e "ver detalhes" em qualquer lugar da página
document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    const quickBtn = e.target.closest('[data-quick-view]');
    if (addBtn) {
        addToCart(Number(addBtn.dataset.add));
        closeQuickView();
    } else if (quickBtn) {
        openQuickView(Number(quickBtn.dataset.quickView));
    }
});

// ==========================================
// 7. VISUALIZAÇÃO RÁPIDA (MODAL)
// ==========================================
const quickView = $('#quickView');

function openQuickView(id) {
    const p = getProduct(id);
    if (!p) return;

    quickView.innerHTML = `
        <div class="modal-box">
            <button class="icon-btn modal-close" aria-label="Fechar"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-gallery">
                <div class="modal-main"><img src="${p.images[0]}" alt="${p.name}"></div>
                ${p.images.length > 1 ? `<div class="modal-thumbs">${thumbsHTML(p.images)}</div>` : ''}
            </div>
            <div class="modal-info">
                ${p.badge ? `<span><span class="badge badge--${p.badge}">${BADGES[p.badge]}</span></span>` : ''}
                <span class="pc-line">${p.line} · Escala ${p.scale}</span>
                <h3>${p.name}</h3>
                <div class="pc-rating"><span class="stars">${starsHTML(p.rating)}</span> ${p.rating.toFixed(1)} · ${p.reviews} avaliações</div>
                <div class="pc-price">${priceHTML(p)}</div>
                <ul>
                    <li><i class="fa-solid fa-certificate"></i> Original com certificado de autenticidade</li>
                    <li><i class="fa-solid fa-box-open"></i> Embalagem reforçada e seguro total</li>
                    <li><i class="fa-solid fa-rotate-left"></i> 7 dias para troca ou devolução</li>
                    ${p.badge === 'preorder' ? '<li><i class="fa-solid fa-calendar-check"></i> Pré-venda: reserve com 20% de entrada</li>' : ''}
                </ul>
                <div class="modal-ctas">
                    <button class="btn btn--primary btn--lg btn--block" data-add="${p.id}">
                        <i class="fa-solid fa-bag-shopping"></i> ${p.badge === 'preorder' ? 'Reservar agora' : 'Adicionar ao carrinho'}
                    </button>
                    <a class="btn btn--whatsapp btn--block" href="${whatsappLink(`Olá! Tenho interesse na ${p.name} (${formatBRL(p.price)}). Pode me ajudar?`)}" target="_blank" rel="noopener">
                        <i class="fa-brands fa-whatsapp"></i> Tirar dúvida no WhatsApp
                    </a>
                </div>
            </div>
        </div>`;

    const mainImg = $('.modal-main img', quickView);
    const thumbs = $$('.pc-thumb', quickView);
    thumbs.forEach(thumb => thumb.addEventListener('click', () => {
        mainImg.src = p.images[thumb.dataset.index];
        mainImg.style.animation = 'none';
        void mainImg.offsetWidth;
        mainImg.style.animation = '';
        thumbs.forEach(t => t.classList.toggle('active', t === thumb));
    }));

    $('.modal-close', quickView).addEventListener('click', closeQuickView);

    quickView.classList.add('is-open');
    quickView.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
}

function closeQuickView() {
    if (!quickView.classList.contains('is-open')) return;
    quickView.classList.remove('is-open');
    quickView.setAttribute('aria-hidden', 'true');
    if (!panels.size) document.body.classList.remove('no-scroll');
}

quickView.addEventListener('click', e => {
    if (e.target === quickView) closeQuickView();
});

// ==========================================
// 8. ANIMAÇÕES AO ROLAR
// ==========================================
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeReveal(scope = document) {
    $$('.reveal:not(.is-visible)', scope).forEach(el => revealObserver.observe(el));
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
updateFavCount();
renderCart();
observeReveal();
