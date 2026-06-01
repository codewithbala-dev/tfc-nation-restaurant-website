/* ── NAVBAR scroll + hamburger ── */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const navul  = document.getElementById('navul');

window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 60);
});

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navul.classList.toggle('open');
});

navul.querySelectorAll('.nav-a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    navul.classList.remove('open');
  });
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const id = this.getAttribute('href');
    if(id === '#') return;
    const el = document.querySelector(id);
    if(el){ e.preventDefault(); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 76, behavior:'smooth' }); }
  });
});
/* ── REVEAL ON SCROLL ── */
const ro = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.querySelectorAll('[data-r]')];
    const delay    = siblings.indexOf(entry.target) * 110;
    setTimeout(() => entry.target.classList.add('on'), delay);
    ro.unobserve(entry.target);
  });
}, { threshold: 0.14 });
document.querySelectorAll('[data-r]').forEach(el => ro.observe(el));

/* ── COUNTER ── */
function runCount(el, target, dur=1600){
  let v=0;
  const t=setInterval(()=>{
    v += Math.ceil(target/(dur/16));
    if(v>=target){ v=target; clearInterval(t); }
    el.textContent = v.toLocaleString();
  },16);
}
const co = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    runCount(e.target, parseInt(e.target.dataset.count));
    co.unobserve(e.target);
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));

/* ── PRICE COUNTER ── */
function runPrice(el, target){
  let v=0;
  const t=setInterval(()=>{
    v+=Math.ceil(target/40);
    if(v>=target){ v=target; clearInterval(t); }
    el.textContent='$'+v;
  },28);
}
const po=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    runPrice(e.target, parseInt(e.target.dataset.price));
    po.unobserve(e.target);
  });
},{threshold:.5});
document.querySelectorAll('[data-price]').forEach(el=>po.observe(el));

/* ── PRODUCT IMAGE 3D TILT ── */
document.querySelectorAll('.prod-img-wrap').forEach(wrap=>{
  wrap.addEventListener('mousemove',function(e){
    const r=this.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width -.5;
    const y=(e.clientY-r.top) /r.height-.5;
    this.style.transform=`perspective(700px) rotateX(${y*-10}deg) rotateY(${x*10}deg)`;
  });
  wrap.addEventListener('mouseleave',function(){
    this.style.transform='';
    this.style.transition='transform .5s ease';
  });
});
/* ── RIPPLE ── */
document.querySelectorAll('.btn,.btn-ord').forEach(btn=>{
  btn.addEventListener('click',function(e){
    const r=this.getBoundingClientRect();
    const size=Math.max(r.width,r.height);
    const sp=document.createElement('span');
    sp.className='ripple';
    sp.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
    this.appendChild(sp);
    setTimeout(()=>sp.remove(),700);
  });
});
/* ── ACTIVE NAV ── */
const sids=['home','features','about','products','contact'];
const navAs=document.querySelectorAll('.nav-a');
const so=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navAs.forEach(a=>a.classList.remove('active'));
      const al=document.querySelector(`.nav-a[href="#${e.target.id}"]`);
      if(al) al.classList.add('active');
    }
  });
},{threshold:.4});
sids.forEach(id=>{ const el=document.getElementById(id); if(el) so.observe(el); });
/* ── CONTACT FORM ── */
const form=document.getElementById('cform');
const ok  =document.getElementById('formok');
if(form){
  form.addEventListener('submit',function(e){
    e.preventDefault();
    const n=document.getElementById('nm').value.trim();
    const em=document.getElementById('em').value.trim();
    const m=document.getElementById('msg').value.trim();
    if(!n||!em||!m){ this.style.animation='shake .45s ease'; setTimeout(()=>this.style.animation='',500); return; }
    const sb=this.querySelector('[type=submit]');
    sb.textContent='Sending…'; sb.disabled=true;
    setTimeout(()=>{
      form.reset(); sb.textContent='Send Message 🍗'; sb.disabled=false;
      ok.classList.add('show');
      setTimeout(()=>ok.classList.remove('show'),5000);
    },1200);
  });
}
/* ── FOOTER YEAR ── */
const yr=document.getElementById('yr');
if(yr) yr.textContent=new Date().getFullYear();

/* ── SHAKE KEYFRAME ── */
const s=document.createElement('style');
s.textContent='@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}';
document.head.appendChild(s);

console.log('%c🍗 TFC Nation Loaded!','color:#c0392b;font-size:1.1rem;font-weight:bold');

