// ---------- Demo data generator ----------
const categories = ['fastfood','hotdrinks','dessert','salads','seafood','drinks'];
const sampleImgs = {
  fastfood: 'https://images.unsplash.com/photo-1604908177522-6b9b7b2a4a6e?q=80&w=900&auto=format&fit=crop',
  hotdrinks: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=900&auto=format&fit=crop',
  dessert: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop',
  salads: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=900&auto=format&fit=crop',
  seafood: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop',
  drinks: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop'
};

const menuGrid = document.getElementById('menuGrid');
// create many items to make page long
const menuData = [];
let id = 1;
for(let cat of categories){
  for(let i=1;i<=8;i++){
    menuData.push({
      id: id++,
      title: `${cat.charAt(0).toUpperCase()+cat.slice(1)} Taom ${i}`,
      desc: 'Yangi, mazali va qo‘lda tayyorlangan.',
      price: `${(6 + (i%7))*1000} so\'m`,
      category: cat,
      img: sampleImgs[cat]
    });
  }
}

// render
function renderMenu(list){
  menuGrid.innerHTML = '';
  list.forEach(item=>{
    const el = document.createElement('article');
    el.className = 'menu-item fade-up';
    el.innerHTML = `
      <div class="thumb" style="background-image:url('${item.img}')"></div>
      <h4>${item.title}</h4>
      <p class="muted">${item.desc}</p>
      <div class="item-meta">
        <div class="muted">${item.category}</div>
        <div class="price">${item.price}</div>
      </div>
    `;
    menuGrid.appendChild(el);
  });
}
renderMenu(menuData);

// Filters
document.querySelectorAll('.filters .chip').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filters .chip').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    if(cat === 'all') renderMenu(menuData);
    else renderMenu(menuData.filter(m=>m.category === cat));
  });
});

// links from categories to filter
document.querySelectorAll('.link-to').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const filter = a.dataset.filter;
    document.querySelectorAll('.filters .chip').forEach(b=>b.classList.remove('active'));
    const targetBtn = [...document.querySelectorAll('.filters .chip')].find(b=>b.dataset.cat === filter);
    if(targetBtn) targetBtn.classList.add('active');
    if(filter === 'all') renderMenu(menuData);
    else renderMenu(menuData.filter(m=>m.category === filter));
    // scroll to menu
    document.getElementById('menu').scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// sticky nav highlight on scroll
const nav = document.getElementById('mainNav');
const sections = [...document.querySelectorAll('main section')];
window.addEventListener('scroll', ()=>{
  const fromTop = window.scrollY + 140;
  sections.forEach(sec=>{
    if(sec.offsetTop <= fromTop && (sec.offsetTop + sec.offsetHeight) > fromTop){
      const id = sec.getAttribute('id');
      document.querySelectorAll('.main-nav a').forEach(a=> a.classList.remove('active'));
      const activeLink = document.querySelector(`.main-nav a[href="#${id}"]`);
      if(activeLink) activeLink.classList.add('active');
    }
  });
});

// mobile menu toggle (simple)
const mobileBtn = document.getElementById('mobileMenuBtn');
mobileBtn.addEventListener('click', ()=> {
  const navEl = document.querySelector('.main-nav');
  if(navEl.style.display === 'flex') navEl.style.display = 'none';
  else navEl.style.display = 'flex';
});

// Dark mode toggle
const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('dark');
  const icon = darkToggle.querySelector('i');
  if(document.body.classList.contains('dark')){
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-regular fa-moon';
  }
});

// subscribe simple action
document.getElementById('subscribe').addEventListener('click', ()=>{
  const email = document.getElementById('email').value.trim();
  if(!email) return alert('Iltimos email kiriting.');
  alert('Rahmat! Obuna bo\'ldingiz.');
});
