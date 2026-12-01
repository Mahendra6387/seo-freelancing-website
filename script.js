document.getElementById('y').textContent=new Date().getFullYear();
const nl=document.getElementById('nl');
document.getElementById('menuBtn').addEventListener('click',()=>nl.classList.toggle('open'));
nl.addEventListener('click',()=>nl.classList.remove('open'));
