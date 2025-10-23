const bgMusic = document.getElementById('bgMusic');
const clickSound = document.getElementById('clickSound');
const cards = document.querySelectorAll('.card');
const main = document.querySelector('main');

// Toca música ao primeiro clique na página
document.body.addEventListener('click', function playMusic() {
  bgMusic.play().catch(err => console.log('Erro ao tocar a música:', err));
  document.body.removeEventListener('click', playMusic);
});

// Dark / Light Mode
const toggleBtn = document.getElementById('toggleMode');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  toggleBtn.textContent = document.body.classList.contains('light') ? "Modo Escuro" : "Modo Claro";
});

// Submenus
document.querySelectorAll('.menu-btn[data-toggle]').forEach(btn => {
  btn.addEventListener('click', ()=>{
    document.getElementById(btn.dataset.toggle).classList.toggle('show');
  });
});

// Partículas de fundo
const particlesContainer = document.getElementById('particles');
for(let i=0;i<100;i++){
  const p = document.createElement('div');
  p.classList.add('particle-bg');
  p.style.left = `${Math.random()*window.innerWidth}px`;
  p.style.top = `${Math.random()*window.innerHeight}px`;
  p.style.setProperty('--dx', `${(Math.random()-0.5)*500}px`);
  p.style.setProperty('--dy', `${(Math.random()-0.5)*500}px`);
  p.style.animationDuration = `${5 + Math.random()*10}s`;
  particlesContainer.appendChild(p);
}

// Cards hover e partículas
main.addEventListener('mousemove', e=>{
  const rect = main.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width/2;
  const y = e.clientY - rect.top - rect.height/2;

  cards.forEach((card,i)=>{
    const offset = (i - cards.length/2) * 60;
    card.style.transform = `rotateY(${x/20}deg) rotateX(${-y/20}deg) translateX(${offset}px)`;
    const glowX = (x/rect.width)*255;
    const glowY = (y/rect.height)*255;
    card.style.boxShadow = `0 0 20px rgb(${glowX},${glowY},255), inset 0 0 15px rgb(${glowX},${glowY},255)`;
  });
});

main.addEventListener('mouseleave', ()=>{
  cards.forEach(card=>{
    card.style.transform = 'rotateY(0deg) rotateX(0deg) translateX(0px)';
    card.style.boxShadow = '0 0 10px #222';
  });
});

// Clique nos cards: partículas + som + pausa bgMusic
cards.forEach(card=>{
  const playBtn = card.querySelector('button');
  
  playBtn.addEventListener('click', () => {
    // Som de clique
    clickSound.currentTime = 0;
    clickSound.play();

    // Para bgMusic
    bgMusic.pause();
    bgMusic.currentTime = 0;

    // Partículas
    for(let i=0;i<20;i++){
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.left = `${Math.random()*card.offsetWidth}px`;
      p.style.top = `${Math.random()*card.offsetHeight}px`;
      p.style.setProperty('--x', `${(Math.random()-0.5)*200}px`);
      p.style.setProperty('--y', `${(Math.random()-0.5)*200}px`);
      card.appendChild(p);
      setTimeout(()=>p.remove(),1000);
    }

    const gameLink = card.getAttribute('data-link');
    window.open(gameLink, "_blank"); // abre em nova aba

    console.log(`Iniciando ${card.querySelector('h3').textContent}...`);
  });
});

// Carrossel automático
let angle = 0;
setInterval(()=>{
  angle += 0.2;
  cards.forEach((card,i)=>{
    const offset = (i - cards.length/2) * 60;
    card.style.transform = `rotateY(${angle}deg) translateX(${offset}px)`;
  });
}, 50);

const muteBtn = document.getElementById('muteBtn');
let isMuted = false;

muteBtn.addEventListener('click', () => {
  isMuted = !isMuted;          // alterna estado
  bgMusic.muted = isMuted;     // silencia ou ativa
  clickSound.muted = isMuted;  // opcional: também silencia os cliques
  muteBtn.textContent = isMuted ? "🔇 Mutado" : "🔊 Som On";
});
