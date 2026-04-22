const mobibt = document.querySelector('#bt');
const nalink = document.querySelector('#links');
const icon = document.querySelector('.bi-list');
mobibt.addEventListener('click', () =>{
  nalink.classList.toggle('mostre');
  icon.classList.toggle('bi-list');
  icon.classList.toggle('bi-x');
});
  document.querySelectorAll('#links a').forEach(link => {
  link.addEventListener('click', () => {
  nalink.classList.remove('mostre');
  icon.classList.add('bi-list');
  icon.classList.remove('bi-x');
  });
  });
const obsec = new IntersectionObserver((entrada) =>{ entrada.forEach(entre => {
  if (entre.isIntersecting){
  entre.target.classList.add('visi');
  }
  });
}, {threshold: 0.25});
document.querySelectorAll('.sec2').forEach(
 sec2 => {
  obsec.observe(sec2);
 });
function aninum(elem){
  const fim = parseInt(elem.getAttribute('data-numero'));
  const tempo = 3000;
  let inicio = 0;
  const incre = fim / (tempo / 16);
  
  const contar = setInterval(() =>{
  inicio += incre;
  if (inicio >= fim){
  elem.textContent = fim;
  clearInterval(contar);
  } else{
  elem.textContent = Math.floor(inicio);
  }
  }, 16);
}
const obnum = new IntersectionObserver((entrada) => {
  entrada.forEach(entre => {
  if (entre.isIntersecting){
  const num1 = entre.target.querySelectorAll('[data-numero]');
  num1.forEach(aninum);
  obnum.unobserve(entre.target);
  }
  });

}, {threshold: 0.25});
const secnum = document.querySelector('#tech');
if (secnum) obnum.observe(secnum);

const formu = document.querySelector('.form1');
formu.addEventListener('submit', (e) =>{
  e.preventDefault();
  alert('Análise requisitada! entraremos em contato em até 24 horas.');
  formu.reset();
});