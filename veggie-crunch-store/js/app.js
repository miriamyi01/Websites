/* CUSTOMIZE CONTENT: Edit product details, labels, and messages below; shared theme colors are in css/styles.css. */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const img = i => i.startsWith('http') ? i : `https://images.unsplash.com/${i}?auto=format&fit=crop&w=700&q=75`;
const money = n => '$' + n.toFixed(2) + ' MXN';

/* Product catalog: "p" is the current price and optional "o" is the original crossed-out price. Remove "o" for no discount. */
const P = [
  { id: 1,  t: 'Favorito',     n: 'Chips de camote',           p: 35,  o: 45,  c: 'chips', i: 'photo-1776145674772-e0b1656d8002' },
  { id: 2,  n: 'Chips de betabel',          p: 35,  c: 'chips', i: 'photo-1777216233792-8a3164ac2ffd' },
  { id: 3,  n: 'Chips de zanahoria',        p: 32,  o: 40,  c: 'chips', i: 'photo-1596097635121-14b63b7a0c23' },
  { id: 4,  t: 'Más vendido',  n: 'Mix de vegetales',          p: 45,  c: 'mixes', i: 'photo-1585443835125-d85820a16e89' },
  { id: 5,  n: 'Chips de papa morada',      p: 38,  c: 'chips', i: 'photo-1528751014936-863e6e7a319c' },
  { id: 6,  n: 'Chips de plátano macho',    p: 29,  o: 35,  c: 'chips', i: 'photo-1613919113640-25732ec5e61f' },
  { id: 7,  t: 'Nuevo',        n: 'Mix arcoíris',              p: 49,  c: 'mixes', i: 'photo-1730815048561-45df6f7f331d' },
  { id: 8,  n: 'Pack degustación',          p: 79,  o: 99,  c: 'packs', i: 'photo-1760997707695-f0b5527e5de9' },
  { id: 9,  t: 'Ahorra más',   n: 'Pack familiar',             p: 129, o: 159, c: 'packs', i: 'photo-1570723735746-c9bd51bd7c40' },
  { id: 10, n: 'Chips de calabaza',         p: 36,  c: 'chips', i: 'https://loremflickr.com/700/700/pumpkin,chips?lock=10' },
  { id: 11, t: 'Nuevo',        n: 'Chips de jícama con limón', p: 34,  c: 'chips', i: 'https://loremflickr.com/700/700/jicama,snack?lock=11' },
  { id: 12, n: 'Chips de camote con chile', p: 33,  o: 42,  c: 'chips', i: 'https://loremflickr.com/700/700/sweet-potato,chili,chips?lock=12' },
  { id: 13, n: 'Chips de kale',             p: 44,  o: 55,  c: 'chips', i: 'https://loremflickr.com/700/700/kale,chips?lock=13' },
  { id: 14, n: 'Mix picante',               p: 47,  c: 'mixes', i: 'https://loremflickr.com/700/700/spicy,vegetable,chips?lock=14' },
  { id: 15, n: 'Mix tropical',              p: 39,  o: 52,  c: 'mixes', i: 'https://loremflickr.com/700/700/tropical,fruit,chips?lock=15' },
  { id: 16, n: 'Pack dúo crunch',           p: 59,  o: 70,  c: 'packs', i: 'https://loremflickr.com/700/700/snack,bags,healthy?lock=16' },
  { id: 17, t: 'Mejor precio', n: 'Pack mensual (12 bolsas)',  p: 349, o: 450, c: 'packs', i: 'https://loremflickr.com/700/700/healthy,snacks,box?lock=17' }
];

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let cart = load('vc_cart', []), user = load('vc_user', null);
const FREE = 199;
let cat = 'all', q = '', sort = 'def', pending = false;
const save = () => { try { localStorage.setItem('vc_cart', JSON.stringify(cart)); localStorage.setItem('vc_user', JSON.stringify(user)); } catch {} };

/* ---------- Toast ---------- */
let tt;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- Views (hash-based subpages) ---------- */
function counters() {
  $$('[data-n]').forEach(el => {
    const end = +el.dataset.n, t0 = performance.now();
    (function f(t) {
      const p = Math.min((t - t0) / 1500, 1);
      el.textContent = Math.round(end * p).toLocaleString('es-MX');
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  });
}
function route() {
  let v = location.hash.slice(1) || 'inicio';
  if (!$('#v-' + v)) v = 'inicio';
  $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
  $$('.menu a').forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + v));
  $('#nav-toggle').checked = false;
  closeAll(); scrollTo(0, 0);
  if (v === 'inicio') counters();
}

/* ---------- Shop: filters, search, and sorting ---------- */
function renderShop() {
  const l = P.filter(x => (cat === 'all' || (cat === 'sale' ? x.o : x.c === cat)) && x.n.toLowerCase().includes(q));
  if (sort === 'asc') l.sort((a, b) => a.p - b.p);
  if (sort === 'desc') l.sort((a, b) => b.p - a.p);
  if (sort === 'az') l.sort((a, b) => a.n.localeCompare(b.n));
  $('#grid').innerHTML = l.map(x => `
    <article class="item">
      <div class="ph${x.i ? '' : ' noimg'}"${x.i ? '' : ` style="background:linear-gradient(135deg,${x.g})"`}>${x.t ? `<span class="tag">${x.t}</span>` : ''}${x.o ? `<span class="off">-${Math.round((1 - x.p / x.o) * 100)}%</span>` : ''}${x.i ? `<img loading="lazy" src="${img(x.i)}" alt="${x.n}" width="700" height="700" onerror="this.closest('.ph').classList.add('noimg');this.remove()">` : `<span class="emo" role="img" aria-label="${x.n}">${x.e}</span>`}</div>
      <h3>${x.n}</h3>
      <div class="row">
        <p>${x.o ? `<s class="old">${money(x.o)}</s>` : ''}<span class="now">${money(x.p)}</span></p>
        <button class="add" data-id="${x.id}" aria-label="Agregar ${x.n}">+</button>
      </div>
    </article>`).join('') || '<p class="empty">No encontramos snacks con ese filtro.</p>';
  $('#count').textContent = l.length + (l.length === 1 ? ' producto' : ' productos');
  reveal($('#grid'));
}

/* ---------- Cart ---------- */
const prod = id => P.find(p => p.id === id);
const total = () => cart.reduce((a, x) => a + x.q * prod(x.id).p, 0);
function renderCart() {
  $('#cartN').textContent = cart.reduce((a, x) => a + x.q, 0);
  const t = total(), left = FREE - t;
  $('#cartTotal').textContent = money(t);
  $('#shipTxt').textContent = t === 0 ? 'Envío gratis desde ' + money(FREE) : left > 0 ? 'Te faltan ' + money(left) + ' para envío gratis' : '¡Tienes envío gratis!';
  $('#shipBar').style.width = Math.min(100, t / FREE * 100) + '%';
  $('#cartList').innerHTML = cart.length ? cart.map(x => {
    const p = prod(x.id);
    return `<li>${p.i ? `<img src="${img(p.i)}" alt="" width="64" height="64">` : `<span class="cemo" style="background:linear-gradient(135deg,${p.g})">${p.e}</span>`}
      <div><b>${p.n}</b><small>${money(p.p)}</small>
      <div class="qty"><button data-a="dec" data-id="${p.id}" aria-label="Quitar uno">−</button><span>${x.q}</span><button data-a="inc" data-id="${p.id}" aria-label="Agregar uno">+</button></div></div>
      <button class="rm" data-a="rm" data-id="${p.id}" aria-label="Eliminar"><i class="fa-solid fa-trash"></i></button></li>`;
  }).join('') : '<li class="empty">Tu carrito está vacío.</li>';
  save();
}
function addCart(id) {
  const it = cart.find(x => x.id === id);
  it ? it.q++ : cart.push({ id, q: 1 });
  renderCart(); toast(prod(id).n + ' agregado al carrito');
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}
function cartAct(a, id) {
  const it = cart.find(x => x.id === id); if (!it) return;
  if (a === 'inc') it.q++;
  if (a === 'dec') it.q--;
  if (a === 'rm' || it.q <= 0) cart = cart.filter(x => x.id !== id);
  renderCart();
}

/* ---------- Modals ---------- */
function closeAll() {
  $$('.modal').forEach(m => m.hidden = true);
  $('#drawer').classList.remove('open'); $('#shade').classList.remove('on');
}
function openM(id) { closeAll(); $('#' + id).hidden = false; }
function openCart() { closeAll(); $('#drawer').classList.add('open'); $('#shade').classList.add('on'); }

/* ---------- Sign-in ---------- */
function renderUser() { $('#loginTxt').textContent = user ? 'Salir (' + user.name + ')' : 'Ingresar'; }
$('#loginBtn').onclick = () => {
  if (user) { user = null; save(); renderUser(); toast('Sesión cerrada'); }
  else openM('loginModal');
};
$('#loginForm').onsubmit = e => {
  e.preventDefault();
  const email = $('#lEmail').value.trim();
  user = { email, name: email.split('@')[0] };
  save(); renderUser(); closeAll(); toast('¡Bienvenido, ' + user.name + '!');
  e.target.reset();
  if (pending) { pending = false; openPay(); }
};

/* ---------- Checkout ---------- */
function openPay() {
  openM('payModal');
  $('#payStep').hidden = false; $('#payOk').hidden = true;
  $('#payTotal').textContent = money(total()); $('#pName').value = user.name;
}
$('#payBtn').onclick = () => {
  if (!cart.length) return toast('Agrega productos primero');
  if (!user) { pending = true; openM('loginModal'); return toast('Inicia sesión para continuar'); }
  openPay();
};
$('#payForm').onsubmit = e => {
  e.preventDefault();
  const b = $('#payGo'); b.disabled = true; b.textContent = 'Procesando…';
  setTimeout(() => {
    $('#orderNo').textContent = 'VC-' + Math.floor(100000 + Math.random() * 900000);
    $('#payStep').hidden = true; $('#payOk').hidden = false;
    cart = []; renderCart(); b.disabled = false; b.textContent = 'Confirmar pedido'; e.target.reset();
  }, 1600);
};

/* ---------- Events ---------- */
$('#cartBtn').onclick = openCart;
$('#search').oninput = e => { q = e.target.value.toLowerCase().trim(); renderShop(); };
$('#sort').onchange = e => { sort = e.target.value; renderShop(); };
$('#contactForm').onsubmit = e => { e.preventDefault(); e.target.reset(); toast('Mensaje enviado'); };
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-close]') || t.classList.contains('modal') || t.id === 'shade') return closeAll();
  const add = t.closest('.add'); if (add) return addCart(+add.dataset.id);
  const a = t.closest('[data-a]'); if (a) return cartAct(a.dataset.a, +a.dataset.id);
  const ch = t.closest('.chip');
  if (ch) { cat = ch.dataset.c; $$('.chip').forEach(c => c.classList.toggle('on', c === ch)); renderShop(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
addEventListener('hashchange', route);

/* ---------- Entrance animation (removed when complete so it does not interfere with hover) ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target; el.classList.add('in'); io.unobserve(el);
  setTimeout(() => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000);
}), { threshold: .12 });
function reveal(root = document) {
  $$('.item,.card,.process li,.photo,.mv>div,.tl>div,details,.stats>div', root).forEach((el, i) => {
    if (el.dataset.rv) return;
    el.dataset.rv = 1; el.style.transitionDelay = (i % 4) * 70 + 'ms';
    el.classList.add('rv'); io.observe(el);
  });
}

/* ---------- Progress bar, header, and back-to-top button ---------- */
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#bar').style.transform = `scaleX(${scrollY / ((h.scrollHeight - innerHeight) || 1)})`;
  $('#toTop').classList.toggle('show', scrollY > 500);
  $('.top').classList.toggle('stuck', scrollY > 10);
}, { passive: true });
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

renderShop(); renderCart(); renderUser(); route(); reveal();