
const nav = document.querySelector('.nav');
if(nav){
  const s=()=>{nav.style.boxShadow = window.scrollY>4 ? '0 6px 20px rgba(31,31,41,.06)' : 'none'};
  s(); window.addEventListener('scroll', s);
}
const burger=document.querySelector('.hamburger'); const menu=document.querySelector('.menu');
if(burger&&menu){ burger.addEventListener('click',()=>{const o=menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o?'true':'false');}); }
