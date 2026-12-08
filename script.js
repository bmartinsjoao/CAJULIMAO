// preload
window.addEventListener('load', ()=>{
  setTimeout(()=>{ document.getElementById('preload').classList.add('done'); }, 1500);
});
// header solid on scroll
const header = document.getElementById('site-header');
addEventListener('scroll', ()=>{ header.classList.toggle('solid', scrollY > 40); }, {passive:true});
// mobile menu
const burger = document.getElementById('burger'), mmenu = document.getElementById('mmenu');
burger.addEventListener('click', ()=> mmenu.classList.toggle('open'));
mmenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mmenu.classList.remove('open')));