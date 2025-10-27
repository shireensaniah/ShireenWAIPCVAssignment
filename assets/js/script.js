// Typing effect
(function typingEffect() {
  const el = document.getElementById('typing');
  const phrases = ['Youth Advocate', 'Event Coordinator', 'Data Enthusiast'];
  let p = 0, i = 0, forward = true;
  function tick() {
    const txt = phrases[p].slice(0, i);
    el.textContent = txt;
    if (forward) {
      if (i < phrases[p].length) i++;
      else { forward = false; setTimeout(tick, 900); return; }
    } else {
      if (i > 0) i--;
      else { forward = true; p = (p + 1) % phrases.length; }
    }
    setTimeout(tick, 90);
  }
  tick();
})();

// Dark/Light theme toggle
(function themeToggle() {
  const btn = document.getElementById('toggleTheme');
  const stored = localStorage.getItem('site-theme');
  if (stored === 'dark') document.body.classList.add('dark');

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
  });
})();

// Contact form validation
(function contactForm() {
  const name = document.getElementById('name');
  const msg = document.getElementById('message');
  const status = document.getElementById('formMsg');
  document.getElementById('sendMsg').addEventListener('click', (e) => {
    e.preventDefault();
    status.textContent = '';
    if (!name.value.trim() || !msg.value.trim()) {
      status.textContent = 'Please add a name and message.';
      return;
    }
    status.textContent = 'Message sent — thank you!';
    name.value = '';
    msg.value = '';
  });
})();

// Download CV
(function downloadCv() {
  document.getElementById('downloadCv').addEventListener('click', () => {
    const data = `Shireen Saniah\nBachelor of Information Systems\nUTP\nLinkedIn: https://www.linkedin.com/in/shireen-saniah-1a042027b/`;
    const blob = new Blob([data], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Shireen_Saniah_CV.txt';
    link.click();
  });
})();

// Year auto-update
document.getElementById('year').textContent = new Date().getFullYear();

