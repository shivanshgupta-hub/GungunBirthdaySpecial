// Create floating hearts
function createHearts() {
  const container = document.getElementById('heartsBg');
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (6 + Math.random() * 8) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (14 + Math.random() * 18) + 'px';
    container.appendChild(heart);
  }
}

// Gift box click
const giftBox = document.getElementById('giftBox');
giftBox.addEventListener('click', () => {
  giftBox.classList.add('shake');
  
  setTimeout(() => {
    giftBox.classList.remove('shake');
    giftBox.classList.add('open');
    
    // Confetti effect (simple)
    createConfetti();
    
    setTimeout(() => {
      goToPage(2);
    }, 1200);
  }, 600);
});

function goToPage(num) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page' + num).classList.add('active');
  
  if (num === 5) {
    createBalloons();
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

function createConfetti() {
  for (let i = 0; i < 40; i++) {
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-20px';
    conf.style.width = '10px';
    conf.style.height = '10px';
    conf.style.background = ['#ff6b9d', '#ffd93d', '#ff4d6d', '#fff'][Math.floor(Math.random()*4)];
    conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    conf.style.zIndex = '100';
    conf.style.animation = `fall ${2 + Math.random()*2}s linear forwards`;
    document.body.appendChild(conf);
    
    setTimeout(() => conf.remove(), 4000);
  }
}

// Add fall animation
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fall {
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(style);

function createBalloons() {
  const container = document.getElementById('balloons');
  const colors = ['🎈', '🎈', '🎈', '❤️', '💖'];
  
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const b = document.createElement('div');
      b.classList.add('balloon');
      b.innerHTML = colors[Math.floor(Math.random() * colors.length)];
      b.style.left = Math.random() * 100 + 'vw';
      b.style.animationDuration = (5 + Math.random() * 4) + 's';
      container.appendChild(b);
      
      setTimeout(() => b.remove(), 9000);
    }, i * 300);
  }
}

// Start
createHearts();