const header=document.querySelector('header');
const onScroll=()=>header.classList.toggle('scrolled',scrollY>30);
onScroll();addEventListener('scroll',onScroll,{passive:true});

const burger=document.querySelector('.burger'),menu=document.querySelector('nav ul');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Cambia este número (formato internacional, sin + ni espacios).
const WHATSAPP='5210000000000';
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const a=document.createElement('a');
  a.href=wa(`Hola FIDES, soy ${f.get('nombre')}.\nServicio: ${f.get('servicio')}\n${f.get('mensaje')||''}`);
  a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
});
document.getElementById('year').textContent=new Date().getFullYear();
