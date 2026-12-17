// ==========================================
// PÁGINA DA COLEÇÃO — filtros, busca e ordenação
// ==========================================

const grid = $('#catalogGrid');
const emptyState = $('#emptyState');
const resultsCount = $('#resultsCount');
const searchInput = $('#searchInput');
const sortSelect = $('#sortSelect');
const priceRange = $('#priceRange');
const priceValue = $('#priceValue');
const filtersPanel = $('#filters');

const params = new URLSearchParams(location.search);
const PRICE_MAX = Number(priceRange.max);

const state = {
    search: params.get('q') || '',
    franchises: params.get('franquia') ? [params.get('franquia')] : [],
    scales: [],
    extras: [],
    maxPrice: PRICE_MAX,
    sort: 'relevance'
};

// Quantidade de peças por franquia ao lado do filtro
$$('[data-count-franchise]').forEach(el => {
    el.textContent = `(${products.filter(p => p.franchise === el.dataset.countFranchise).length})`;
});

function getFiltered() {
    const term = state.search.trim().toLowerCase();

    const list = products.filter(p => {
        const text = `${p.name} ${p.line} ${FRANCHISES[p.franchise]} ${p.scale}`.toLowerCase();
        return (!term || text.includes(term)) &&
            (!state.franchises.length || state.franchises.includes(p.franchise)) &&
            (!state.scales.length || state.scales.includes(p.scale)) &&
            (!state.extras.length || state.extras.includes(p.badge)) &&
            p.price <= state.maxPrice;
    });

    const sorters = {
        'price-asc': (a, b) => a.price - b.price,
        'price-desc': (a, b) => b.price - a.price,
        rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
        name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
        relevance: (a, b) => a.id - b.id
    };
    return list.sort(sorters[state.sort]);
}

function render() {
    const list = getFiltered();

    grid.innerHTML = '';
    list.forEach((p, i) => {
        const card = createProductCard(p);
        card.style.setProperty('--d', `${(i % 4) * 0.08}s`);
        grid.appendChild(card);
    });
    observeReveal(grid);

    emptyState.hidden = list.length > 0;
    resultsCount.innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? 'peça encontrada' : 'peças encontradas'}`;

    syncControls();
}

// Mantém checkboxes, chips, contador e breadcrumb iguais ao estado
function syncControls() {
    $$('input[name="franchise"]').forEach(cb => { cb.checked = state.franchises.includes(cb.value); });
    $$('input[name="scale"]').forEach(cb => { cb.checked = state.scales.includes(cb.value); });
    $$('input[name="extra"]').forEach(cb => { cb.checked = state.extras.includes(cb.value); });

    $$('.chip').forEach(chip => {
        const f = chip.dataset.franchise;
        const active = f === 'all'
            ? state.franchises.length === 0
            : state.franchises.length === 1 && state.franchises[0] === f;
        chip.classList.toggle('is-active', active);
    });

    priceRange.value = state.maxPrice;
    priceValue.textContent = state.maxPrice >= PRICE_MAX
        ? 'Qualquer valor'
        : `Até ${formatBRL(state.maxPrice).replace(',00', '')}`;

    const active = state.franchises.length + state.scales.length + state.extras.length + (state.maxPrice < PRICE_MAX ? 1 : 0);
    const pill = $('#activeFilters');
    pill.hidden = active === 0;
    pill.textContent = active;

    $('#crumbCurrent').textContent = state.franchises.length === 1 ? FRANCHISES[state.franchises[0]] : 'Todos';
}

// ---------- Eventos ----------
let searchTimer;
searchInput.value = state.search;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        state.search = searchInput.value;
        render();
    }, 200);
});

sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    render();
});

$('#franchiseChips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.franchises = chip.dataset.franchise === 'all' ? [] : [chip.dataset.franchise];
    render();
});

const groups = { franchise: 'franchises', scale: 'scales', extra: 'extras' };
filtersPanel.addEventListener('change', e => {
    const key = groups[e.target.name];
    if (!key) return;
    state[key] = $$(`input[name="${e.target.name}"]:checked`).map(cb => cb.value);
    render();
});

priceRange.addEventListener('input', () => {
    state.maxPrice = Number(priceRange.value);
    render();
});

function clearFilters() {
    Object.assign(state, { search: '', franchises: [], scales: [], extras: [], maxPrice: PRICE_MAX });
    searchInput.value = '';
    render();
}

$('#clearFilters').addEventListener('click', clearFilters);
$('#emptyClear').addEventListener('click', clearFilters);

// Gaveta de filtros no celular/tablet
$('#filterToggle').addEventListener('click', () => openPanel(filtersPanel));
$$('[data-close-filters]').forEach(el => el.addEventListener('click', () => closePanel(filtersPanel)));

render();
