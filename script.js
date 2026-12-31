const scenes = ['opening', 'letter', 'love', 'final'];
const hearts = document.getElementById('hearts');

for (let i = 0; i < 18; i += 1) {
  const heart = document.createElement('span');
  heart.className = 'particle';
  heart.textContent = i % 3 === 0 ? '✦' : '♥';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty('--size', `${8 + Math.random() * 15}px`);
  heart.style.setProperty('--duration', `${10 + Math.random() * 12}s`);
  heart.style.setProperty('--delay', `${Math.random() * -18}s`);
  heart.style.setProperty('--drift', `${-60 + Math.random() * 120}px`);
  hearts.appendChild(heart);
}

function showScene(nextScene) {
  scenes.forEach((name) => {
    const scene = document.getElementById(name);
    const active = name === nextScene;
    scene.classList.toggle('is-active', active);
    scene.setAttribute('aria-hidden', String(!active));
  });
}

document.getElementById('beginButton').addEventListener('click', () => showScene('letter'));
document.getElementById('heartButton').addEventListener('click', () => showScene('love'));
document.getElementById('proposalButton').addEventListener('click', () => {
  showScene('final');
  for (let i = 0; i < 10; i += 1) {
    setTimeout(() => {
      const heart = document.createElement('span');
      heart.className = 'particle';
      heart.textContent = '♥';
      heart.style.left = `${35 + Math.random() * 30}%`;
      heart.style.setProperty('--size', `${14 + Math.random() * 16}px`);
      heart.style.setProperty('--duration', `${4 + Math.random() * 3}s`);
      heart.style.setProperty('--delay', '0s');
      heart.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
      hearts.appendChild(heart);
    }, i * 120);
  }
});
document.getElementById('replayButton').addEventListener('click', () => showScene('opening'));
