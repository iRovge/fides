const header=document.querySelector('header');
const onScroll=()=>header.classList.toggle('scrolled',scrollY>30);
onScroll();addEventListener('scroll',onScroll,{passive:true});

const burger=document.querySelector('.burger'),menu=document.querySelector('nav ul');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// El formulario abre WhatsApp con el mensaje prellenado.
// Cambia este número (formato internacional, sin + ni espacios).
const WHATSAPP='5210000000000';
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const t=`Hola FIDES, soy ${f.get('nombre')}.%0AServicio: ${f.get('servicio')}%0ATel/Email: ${f.get('contacto')}%0A${encodeURIComponent(f.get('mensaje')||'')}`;
  const a=document.createElement('a');a.href=`https://wa.me/${WHATSAPP}?text=${t}`;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
});
document.getElementById('year').textContent=new Date().getFullYear();
