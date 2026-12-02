const header=document.querySelector('header');
const onScroll=()=>header.classList.toggle('scrolled',scrollY>30);
onScroll();addEventListener('scroll',onScroll,{passive:true});

const burger=document.querySelector('.burger'),menu=document.querySelector('nav ul');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();

document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const [num,nombre]=(e.submitter&&e.submitter.value||'6143570431|Ruy').split('|');
  const v=k=>(f.get(k)||'').trim();
  const msg=`Hola, Lic. ${nombre}. Me gustaría recibir informes.\n\nNombre: ${v('nombre')}\nEmpresa o proyecto: ${v('empresa')}\nServicio de interés: ${v('servicio')}\nCiudad: ${v('ciudad')}\nComentarios: ${v('comentarios')}`;
  const a=document.createElement('a');
  a.href=`https://wa.me/52${num}?text=${encodeURIComponent(msg)}`;
  a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
});

// Oculta la barra flotante cuando ya se ve el formulario
const bar=document.querySelector('.bar'),contacto=document.getElementById('contacto');
if(bar&&contacto)new IntersectionObserver(es=>bar.classList.toggle('off',es[0].isIntersecting),{threshold:.15}).observe(contacto);
