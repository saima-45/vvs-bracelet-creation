const WA_PRIMARY = "919510565323";
const WA_SECONDARY = "919898118757";
const INSTAGRAM_URL = "https://www.instagram.com/vvs_bracelet_creation/";

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('productModal');
const sliderTrack = document.getElementById('sliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const slideCounter = document.getElementById('slideCounter');
const modalThumbs = document.getElementById('modalThumbs');
const customNoteInput = document.getElementById('customNoteInput');

let activeFilter = 'All';
let selectedProduct = null;
let currentSlideIndex = 0;

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchesCat = activeFilter === 'All' || p.category === activeFilter;
    const haystack = `${p.code} #${p.id} ${p.name} ${p.category} ${p.description} ${p.price}`.toLowerCase();
    return matchesCat && haystack.includes(term);
  });

  grid.innerHTML = filtered.map(p => {
    const imgs = (p.images && p.images.length) ? p.images : [p.image];
    const hasMulti = imgs.length > 1;
    const slidesHtml = imgs.map((src, idx) =>
      `<img loading="lazy" src="${src}" alt="${p.name} — view ${idx + 1}">`
    ).join('');

    const sliderControls = hasMulti ? `
      <span class="multi-badge">1/${imgs.length} photos</span>
      <button type="button" class="card-arrow prev" data-card-prev aria-label="Previous photo">‹</button>
      <button type="button" class="card-arrow next" data-card-next aria-label="Next photo">›</button>
      <div class="card-dots">
        ${imgs.map((_, i) => `<button type="button" class="card-dot ${i === 0 ? 'active' : ''}" data-card-dot="${i}" aria-label="Photo ${i + 1}"></button>`).join('')}
      </div>
    ` : '';

    return `
      <article class="product-card" tabindex="0" role="button" aria-label="View ${p.code} ${p.name}" data-id="${p.id}">
        <div class="product-photo" data-slide-idx="0" data-slide-total="${imgs.length}">
          <span class="code-badge">${p.code}</span>
          <div class="card-track">${slidesHtml}</div>
          ${sliderControls}
          <span class="quick-view">${hasMulti ? 'SLIDE OR VIEW DETAILS ↗' : 'VIEW & ORDER ↗'}</span>
        </div>
        <div class="product-meta">
          <div>
            <h3>${p.name}</h3>
            <p>${p.category}</p>
          </div>
          <span class="price-tag">${p.price}</span>
        </div>
      </article>
    `;
  }).join('');

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'design' : 'designs'}`;
  emptyState.classList.toggle('hidden', filtered.length !== 0);
}

function setCardSlide(photoEl, nextIdx) {
  const total = Number(photoEl.dataset.slideTotal || 1);
  if (total <= 1) return;
  const idx = ((nextIdx % total) + total) % total;
  photoEl.dataset.slideIdx = String(idx);
  const track = photoEl.querySelector('.card-track');
  if (track) {
    track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
  }
  const badge = photoEl.querySelector('.multi-badge');
  if (badge) badge.textContent = `${idx + 1}/${total} photos`;
  photoEl.querySelectorAll('.card-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

function goModalSlide(nextIdx) {
  if (!selectedProduct) return;
  const imgs = selectedProduct.images || [selectedProduct.image];
  if (imgs.length <= 1) return;
  currentSlideIndex = ((nextIdx % imgs.length) + imgs.length) % imgs.length;
  sliderTrack.scrollTo({ left: currentSlideIndex * sliderTrack.clientWidth, behavior: 'smooth' });
  updateModalSlideIndicators();
}

function updateModalSlideIndicators() {
  if (!selectedProduct) return;
  const imgs = selectedProduct.images || [selectedProduct.image];
  slideCounter.textContent = `${currentSlideIndex + 1} / ${imgs.length}`;
  modalThumbs.querySelectorAll('.modal-thumb').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === currentSlideIndex);
  });
}

function openProduct(id) {
  selectedProduct = PRODUCTS.find(p => String(p.id) === String(id));
  if (!selectedProduct) return;

  const imgs = (selectedProduct.images && selectedProduct.images.length) ? selectedProduct.images : [selectedProduct.image];
  currentSlideIndex = 0;

  sliderTrack.innerHTML = imgs.map((src, idx) =>
    `<img src="${src}" alt="${selectedProduct.name} — angle ${idx + 1}">`
  ).join('');
  sliderTrack.scrollLeft = 0;

  const hasMulti = imgs.length > 1;
  sliderPrev.classList.toggle('hidden', !hasMulti);
  sliderNext.classList.toggle('hidden', !hasMulti);
  slideCounter.classList.toggle('hidden', !hasMulti);
  modalThumbs.classList.toggle('hidden', !hasMulti);

  if (hasMulti) {
    slideCounter.textContent = `1 / ${imgs.length}`;
    modalThumbs.innerHTML = imgs.map((src, idx) => `
      <button type="button" class="modal-thumb ${idx === 0 ? 'active' : ''}" data-thumb-idx="${idx}" aria-label="View image ${idx + 1}">
        <img src="${src}" alt="">
      </button>
    `).join('');
  } else {
    modalThumbs.innerHTML = '';
  }

  document.getElementById('modalCode').textContent = selectedProduct.code;
  document.getElementById('modalCategory').textContent = selectedProduct.category.toUpperCase();
  document.getElementById('modalTitle').textContent = selectedProduct.name;
  document.getElementById('modalDescription').textContent = selectedProduct.description;
  document.getElementById('modalPrice').textContent = selectedProduct.price;
  customNoteInput.value = '';

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function buildWhatsAppUrl(number, product) {
  if (!product) {
    const msg = "Hello VVS Bracelet Creation! I would like to enquire about a custom handmade order.";
    return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  }
  const note = customNoteInput.value.trim();
  const notePart = note ? `\nCustomisation Preference: ${note}` : '';
  const msg = `Hello VVS Bracelet Creation! I would like to place an order / enquire about:\n• Product: ${product.code} — ${product.name}\n• Price: ${product.price}${notePart}\nPlease share availability & payment details.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

// Grid interactions (card slider arrows/dots vs opening modal)
grid.addEventListener('click', e => {
  const prevBtn = e.target.closest('[data-card-prev]');
  if (prevBtn) {
    e.stopPropagation();
    const photoEl = prevBtn.closest('.product-photo');
    setCardSlide(photoEl, Number(photoEl.dataset.slideIdx || 0) - 1);
    return;
  }
  const nextBtn = e.target.closest('[data-card-next]');
  if (nextBtn) {
    e.stopPropagation();
    const photoEl = nextBtn.closest('.product-photo');
    setCardSlide(photoEl, Number(photoEl.dataset.slideIdx || 0) + 1);
    return;
  }
  const dotBtn = e.target.closest('[data-card-dot]');
  if (dotBtn) {
    e.stopPropagation();
    const photoEl = dotBtn.closest('.product-photo');
    setCardSlide(photoEl, Number(dotBtn.dataset.cardDot));
    return;
  }
  const card = e.target.closest('.product-card');
  if (card) openProduct(card.dataset.id);
});

grid.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('product-card')) {
    e.preventDefault();
    openProduct(e.target.dataset.id);
  }
});

// Modal slider controls & touch swipe sync
sliderPrev.addEventListener('click', () => goModalSlide(currentSlideIndex - 1));
sliderNext.addEventListener('click', () => goModalSlide(currentSlideIndex + 1));
modalThumbs.addEventListener('click', e => {
  const btn = e.target.closest('[data-thumb-idx]');
  if (btn) goModalSlide(Number(btn.dataset.thumbIdx));
});
sliderTrack.addEventListener('scroll', () => {
  if (!sliderTrack.clientWidth) return;
  const idx = Math.round(sliderTrack.scrollLeft / sliderTrack.clientWidth);
  if (idx !== currentSlideIndex) {
    currentSlideIndex = idx;
    updateModalSlideIndicators();
  }
});

// Filters & Search
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  activeFilter = b.dataset.filter;
  document.querySelectorAll('.filter').forEach(x => x.classList.toggle('active', x === b));
  renderProducts();
});
searchInput.addEventListener('input', renderProducts);

// Modal close & keyboard navigation
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
document.addEventListener('keydown', e => {
  if (modal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') goModalSlide(currentSlideIndex - 1);
  if (e.key === 'ArrowRight') goModalSlide(currentSlideIndex + 1);
});

// WhatsApp order buttons
document.getElementById('modalWaPrimary').addEventListener('click', () => {
  window.open(buildWhatsAppUrl(WA_PRIMARY, selectedProduct), '_blank', 'noopener');
});
document.getElementById('modalWaSecondary').addEventListener('click', () => {
  window.open(buildWhatsAppUrl(WA_SECONDARY, selectedProduct), '_blank', 'noopener');
});
document.querySelectorAll('[data-wa]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.open(buildWhatsAppUrl(btn.dataset.wa, null), '_blank', 'noopener');
  });
});

// Mobile menu & footer year
document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.topbar').classList.toggle('nav-open');
});
document.querySelectorAll('.topbar nav a').forEach(a => {
  a.addEventListener('click', () => document.querySelector('.topbar').classList.remove('nav-open'));
});
document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();
