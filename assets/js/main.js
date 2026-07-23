/* =========================================================
   AMÔ · interações do site
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Catálogo (curadoria demonstrativa) ----------
     Os placeholders usam arte em gradiente. Para usar fotos reais
     do Instagram @aamoloja, defina `img` com o caminho da imagem
     em cada item — o card exibe a foto automaticamente. */
  const CATALOG = [
    { name: 'Vestido Solar', brand: 'Cris Barros', price: 'R$ 689', cat: 'vestidos', art: 3, badge: 'Novo' },
    { name: 'Blazer Linho', brand: 'Le Lis', price: 'R$ 749', cat: 'alfaiataria', art: 2 },
    { name: 'Tricot Dune', brand: 'Animale', price: 'R$ 429', cat: 'tricot', art: 5, badge: 'Novo' },
    { name: 'Camisa Seda', brand: 'Shoulder', price: 'R$ 389', cat: 'blusas', art: 1 },
    { name: 'Vestido Midi Âmbar', brand: 'Dress To', price: 'R$ 559', cat: 'vestidos', art: 5 },
    { name: 'Calça Alfaiataria', brand: 'Le Lis', price: 'R$ 499', cat: 'alfaiataria', art: 4 },
    { name: 'Cardigã Areia', brand: 'NV Bordô', price: 'R$ 459', cat: 'tricot', art: 2, badge: 'Novo' },
    { name: 'Saia Envelope', brand: 'Animale', price: 'R$ 419', cat: 'saias', art: 6 },
    { name: 'Vestido Chemise', brand: 'Maria Filó', price: 'R$ 629', cat: 'vestidos', art: 1 },
    { name: 'Colete Sartorial', brand: 'Shoulder', price: 'R$ 389', cat: 'alfaiataria', art: 4 },
    { name: 'Blusa Gola Laço', brand: 'Cris Barros', price: 'R$ 349', cat: 'blusas', art: 3 },
    { name: 'Lenço Seda Terra', brand: 'Amô Seleção', price: 'R$ 189', cat: 'acessorios', art: 5, badge: 'Novo' },
    { name: 'Bolsa Estruturada', brand: 'Amô Seleção', price: 'R$ 899', cat: 'acessorios', art: 2 },
    { name: 'Tricot Trançado', brand: 'Animale', price: 'R$ 489', cat: 'tricot', art: 6 },
    { name: 'Vestido Longo Areia', brand: 'Dress To', price: 'R$ 799', cat: 'vestidos', art: 4 },
    { name: 'Calça Pantalona', brand: 'Le Lis', price: 'R$ 529', cat: 'alfaiataria', art: 5 }
  ];

  const cardHTML = (p) => {
    const media = p.img
      ? `<img class="product__art" src="${p.img}" alt="${p.name} — ${p.brand}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
      : `<div class="product__art art art--${p.art} art--noise"></div>
         <div class="art-caption"><span>${p.brand}</span><strong>${p.name}</strong></div>`;
    return `<article class="product" data-cat="${p.cat}">
      <div class="product__media">
        ${p.badge ? `<span class="product__badge">${p.badge}</span>` : ''}
        <button class="product__fav" aria-label="Favoritar" data-fav>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 20s-7-4.35-9.5-8.5C.9 8.5 2.5 5 6 5c2 0 3.2 1.2 4 2.3C10.8 6.2 12 5 14 5c3.5 0 5.1 3.5 3.5 6.5C19 15.65 12 20 12 20z"/></svg>
        </button>
        ${media}
        <div class="product__quick">Espiar peça</div>
      </div>
      <div class="product__brand">${p.brand}</div>
      <h3 class="product__name">${p.name}</h3>
      <div class="product__price">${p.price}</div>
    </article>`;
  };

  /* ---------- Preenche grade da home ---------- */
  const home = document.getElementById('homeProducts');
  if (home) home.innerHTML = CATALOG.slice(0, 8).map(cardHTML).join('');

  /* ---------- Preenche grade da coleção + filtros ---------- */
  const shop = document.getElementById('shopProducts');
  if (shop) {
    const render = (cat) => {
      const items = cat === 'todos' ? CATALOG : CATALOG.filter((p) => p.cat === cat);
      shop.innerHTML = items.map(cardHTML).join('');
      const count = document.getElementById('shopCount');
      if (count) count.textContent = `${items.length} peça${items.length > 1 ? 's' : ''}`;
      bindFavs();
      observeReveal(shop.querySelectorAll('.product'));
    };
    const chips = document.querySelectorAll('.chip');
    chips.forEach((chip) => chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      render(chip.dataset.filter);
      history.replaceState(null, '', chip.dataset.filter === 'todos' ? '#' : '#' + chip.dataset.filter);
    }));
    const initial = (location.hash || '').replace('#', '') || 'todos';
    const match = document.querySelector(`.chip[data-filter="${initial}"]`);
    (match || chips[0]).classList.add('is-active');
    render(match ? initial : 'todos');
  }

  /* ---------- Grade do Instagram ---------- */
  const insta = document.getElementById('instaGrid');
  if (insta) {
    const arts = [1, 3, 5, 2, 6, 4, 5, 3];
    insta.innerHTML = arts.map((a) => `
      <a href="https://www.instagram.com/aamoloja/" target="_blank" rel="noopener" class="insta__cell">
        <div class="art art--${a} art--noise"></div>
        <span class="insta__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span>
      </a>`).join('');
  }

  /* ---------- Imagem editorial (com fallback em gradiente) ---------- */
  document.querySelectorAll('img[data-src]').forEach((img) => {
    img.addEventListener('error', function () { this.style.display = 'none'; });
    img.src = img.dataset.src;
  });

  /* ---------- Favoritar ---------- */
  function bindFavs() {
    document.querySelectorAll('[data-fav]').forEach((btn) => {
      if (btn._bound) return; btn._bound = true;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('is-on');
        btn.querySelector('svg').style.fill = btn.classList.contains('is-on') ? 'currentColor' : 'none';
      });
    });
  }
  bindFavs();

  /* ---------- Menu mobile ---------- */
  const body = document.body;
  const open = () => body.classList.add('menu-open');
  const close = () => body.classList.remove('menu-open');
  const t = document.getElementById('navToggle');
  const c = document.getElementById('menuClose');
  if (t) t.addEventListener('click', () => body.classList.toggle('menu-open'));
  if (c) c.addEventListener('click', close);
  document.querySelectorAll('.mobile-menu a').forEach((a) => a.addEventListener('click', close));

  /* ---------- Header com sombra ao rolar ---------- */
  const header = document.getElementById('header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Revelação em scroll ---------- */
  function observeReveal(nodes) {
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in')); return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach((n) => io.observe(n));
  }
  observeReveal(document.querySelectorAll('[data-reveal]'));

  /* ---------- Marquee de marcas (duplica p/ loop contínuo) ---------- */
  const track = document.getElementById('brandsTrack');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- Formulários (demonstração) ---------- */
  document.querySelectorAll('[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Recebido, obrigada ♡';
      btn.disabled = true;
      form.reset();
      setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 3200);
    });
  });
})();
