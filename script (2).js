// بيانات المنيو. كل صنف ليه صورة في فولدر images باسم الملف img.jpg
// بيانات المنيو. الصور في ملف images.js
const MENU = [
 {
  "id": 0,
  "cat": "burger",
  "img": "crispy-chicken",
  "name": "كرسبي تشيكن برجر",
  "desc": "صدر فراخ مقرمش، كولسلو، مخلل، صوص خاص",
  "price": 105,
  "cut": false
 },
 {
  "id": 1,
  "cat": "burger",
  "img": "double-cheese",
  "name": "دبل تشيز برجر",
  "desc": "قطعتين لحم، دبل شيدر، طماطم، مخلل، خس",
  "price": 135,
  "cut": true
 },
 {
  "id": 2,
  "cat": "pizza",
  "img": "veggie-pizza",
  "name": "بيتزا خضار",
  "desc": "مشروم، زيتون، فلفل ألوان، طماطم، موتزاريلا",
  "price": 115,
  "cut": true
 },
 {
  "id": 3,
  "cat": "pizza",
  "img": "chicken-ranch",
  "name": "بيتزا تشيكن رانش وباربكيو",
  "desc": "قطع فراخ، صوص رانش وباربكيو، موتزاريلا",
  "price": 150,
  "cut": false
 },
 {
  "id": 4,
  "cat": "pizza",
  "img": "pepperoni",
  "name": "بيتزا بيبروني",
  "desc": "بيبروني، موتزاريلا، أعشاب، حافة مقرمشة",
  "price": 140,
  "cut": true
 },
 {
  "id": 5,
  "cat": "shake",
  "img": "oreo-shake",
  "name": "ميلك شيك أوريو",
  "desc": "أوريو وآيس كريم، كريمة، صوص شوكولاتة",
  "price": 90,
  "cut": false
 },
 {
  "id": 6,
  "cat": "shake",
  "img": "caramel-shake",
  "name": "ميلك شيك كراميل",
  "desc": "كراميل، كريمة مخفوقة، شوكولاتة سايحة",
  "price": 85,
  "cut": false
 },
 {
  "id": 7,
  "cat": "hot",
  "img": "hot-marshmallow",
  "name": "هوت شوكليت بالمارشميلو",
  "desc": "شوكولاتة ساخنة، مارشميلو، صوص شوكولاتة",
  "price": 65,
  "cut": false
 },
 {
  "id": 8,
  "cat": "hot",
  "img": "hot-caramel",
  "name": "هوت شوكليت بالكراميل",
  "desc": "شوكولاتة ساخنة، كريمة، صوص كراميل",
  "price": 70,
  "cut": false
 },
 {
  "id": 9,
  "cat": "dessert",
  "img": "strawberry-cake",
  "name": "كيكة فراولة بالكريمة",
  "desc": "طبقات كيك إسفنجي وكريمة وفراولة طازجة",
  "price": 75,
  "cut": false
 },
 {
  "id": 10,
  "cat": "dessert",
  "img": "choco-cake",
  "name": "كيكة شوكولاتة",
  "desc": "كيك شوكولاتة غني مع صوص شوكولاتة بالبندق",
  "price": 70,
  "cut": false
 },
 {
  "id": 11,
  "cat": "dessert",
  "img": "strawberry-cheesecake",
  "name": "تشيز كيك فراولة",
  "desc": "قاعدة بسكويت، كريمة تشيز ناعمة، وجه فراولة",
  "price": 85,
  "cut": false
 },
 {
  "id": 12,
  "cat": "dessert",
  "img": "caramel-cheesecake",
  "name": "تشيز كيك كراميل",
  "desc": "قاعدة بسكويت، كريمة تشيز ناعمة، وجه كراميل",
  "price": 85,
  "cut": false
 }
];
const CATS = {all:'الكل',burger:'برجر',pizza:'بيتزا',shake:'ميلك شيك',hot:'هوت شوكليت',dessert:'حلويات'};

const $ = s => document.querySelector(s);
const money = n => n.toLocaleString('ar-EG') + ' جنيه';
let cat = 'all', q = '', cart = {};

try { cart = JSON.parse(localStorage.getItem('cart') || '{}'); } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) {} };

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}

function renderTabs(){
  $('#tabs').innerHTML = Object.entries(CATS).map(([k,v]) =>
    `<button class="tab" data-c="${k}" aria-pressed="${k===cat}">${v}</button>`).join('');
}

function renderMenu(){
  const list = MENU.filter(m => (cat==='all'||m.cat===cat) && (m.name+m.desc).includes(q));
  $('#grid').innerHTML = list.length ? list.map(m => `
    <article class="item reveal">
      <div class="pic">
        <img class="${m.cut?'cut':''}" src="${IMAGES[m.img]}" alt="${m.name}" loading="lazy">
      </div>
      <div class="body">
        <h3>${m.name}</h3><p>${m.desc}</p>
        <div class="row"><span class="price">${money(m.price)}</span><button class="add" data-id="${m.id}">أضف</button></div>
      </div>
    </article>`).join('') : '<div class="empty">مفيش صنف بالاسم ده. جرب كلمة تانية.</div>';
  observe();
}

function renderCart(){
  const ids = Object.keys(cart);
  const count = ids.reduce((s,i)=>s+cart[i],0);
  $('#count').textContent = count;
  $('#lines').innerHTML = ids.length ? ids.map(i => `
    <div class="line"><span class="n">${MENU[i].name}</span>
    <span class="q"><button data-m="${i}" aria-label="نقص">−</button><b>${cart[i]}</b><button data-p="${i}" aria-label="زوّد">+</button></span>
    <b>${money(MENU[i].price*cart[i])}</b></div>`).join('') : '<div class="none">السلة فاضية. اضغط أضف على أي صنف.</div>';
  $('#total').textContent = money(ids.reduce((s,i)=>s+MENU[i].price*cart[i],0));
  save();
}

const drawer = on => { $('#drawer').classList.toggle('on',on); $('#overlay').classList.toggle('on',on); };

document.addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.c) { cat = t.dataset.c; renderTabs(); renderMenu(); }
  if (t.dataset.id) {
    cart[t.dataset.id] = (cart[t.dataset.id]||0) + 1; renderCart();
    toast('اتضاف للسلة: ' + MENU[t.dataset.id].name);
    const b=$('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }
  if (t.dataset.p) { cart[t.dataset.p]++; renderCart(); }
  if (t.dataset.m) { if (--cart[t.dataset.m] <= 0) delete cart[t.dataset.m]; renderCart(); }
});
$('#cartBtn').onclick = () => drawer(true);
$('#closeCart').onclick = $('#overlay').onclick = () => drawer(false);
$('#clear').onclick = () => { cart = {}; renderCart(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') drawer(false); });
$('#search').oninput = e => { q = e.target.value.trim(); renderMenu(); };

// الهيدر بيتظلل لما تنزل بالصفحة
addEventListener('scroll', () => $('header').classList.toggle('scrolled', scrollY > 10), {passive:true});

// ظهور الكروت تدريجياً
let io;
function observe(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(el=>el.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.1});
  els.forEach(el => io.observe(el));
}

// عدّاد الأرقام في الإحصائيات
function counters(){
  document.querySelectorAll('[data-n]').forEach(el => {
    const end = +el.dataset.n, t0 = performance.now(), dur = 1200;
    (function tick(t){ const p=Math.min((t-t0)/dur,1); el.textContent=Math.round(end*p).toLocaleString('ar-EG'); if(p<1) requestAnimationFrame(tick); })(t0);
  });
}

renderTabs(); renderMenu(); renderCart(); counters();
