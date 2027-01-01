(() => {
  // Keep the page available offline when it is hosted over HTTPS.
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heartsLayer = document.querySelector('.floating-hearts');

  if (heartsLayer && !reduceMotion) {
    const symbols = ['♡', '♥', '✧'];
    for (let i = 0; i < 9; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = symbols[i % symbols.length];
      heart.style.left = `${5 + Math.random() * 90}%`;
      heart.style.animationDelay = `${Math.random() * 12}s`;
      heart.style.animationDuration = `${13 + Math.random() * 9}s`;
      heart.style.fontSize = `${12 + Math.random() * 13}px`;
      heartsLayer.appendChild(heart);
    }
  }

  const yesButton = document.getElementById('answer-yes');
  const noButton = document.getElementById('answer-no');
  const actions = document.getElementById('proposal-actions');
  const nudge = document.getElementById('proposal-nudge');
  const response = document.getElementById('proposal-response');

  if (!yesButton || !noButton || !actions || !nudge || !response) return;

  let dodgeCount = 0;
  let accepted = false;

  function teaseNoButton(event) {
    if (accepted) return;
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    actions.classList.add('is-teasing');
    noButton.classList.add('is-running');
    noButton.textContent = '😂 Nice try!';
    nudge.hidden = false;
    nudge.textContent = dodgeCount % 2 === 0
      ? '😂 Hehe, think again from the heart, Ayra! 💗'
      : 'You almost caught me! 😂 Give that heart another thought. 💞';

    const maxLeft = Math.max(0, actions.clientWidth - noButton.offsetWidth);
    const maxTop = Math.max(0, actions.clientHeight - noButton.offsetHeight);
    const yesRect = yesButton.getBoundingClientRect();
    const parentRect = actions.getBoundingClientRect();
    const corners = [
      { left: 3, top: 3 },
      { left: maxLeft - 3, top: 3 },
      { left: 3, top: maxTop - 3 },
      { left: maxLeft - 3, top: maxTop - 3 }
    ];

    // Cycle through the corners so the button stays inside the proposal card.
    // Choose a spot that does not cover the Yes button.
    let chosen = corners[dodgeCount % corners.length];
    for (let i = 0; i < corners.length; i += 1) {
      const candidate = corners[(dodgeCount + i) % corners.length];
      const candidateRect = {
        left: parentRect.left + candidate.left,
        right: parentRect.left + candidate.left + noButton.offsetWidth,
        top: parentRect.top + candidate.top,
        bottom: parentRect.top + candidate.top + noButton.offsetHeight
      };
      const overlapsYes = !(
        candidateRect.right + 8 < yesRect.left ||
        candidateRect.left - 8 > yesRect.right ||
        candidateRect.bottom + 8 < yesRect.top ||
        candidateRect.top - 8 > yesRect.bottom
      );
      if (!overlapsYes) {
        chosen = candidate;
        break;
      }
    }

    noButton.style.left = `${Math.max(0, chosen.left)}px`;
    noButton.style.top = `${Math.max(0, chosen.top)}px`;
    dodgeCount += 1;
  }

  // On mouse, pen, or a phone touch, the playful No button scoots away.
  noButton.addEventListener('pointerenter', teaseNoButton);
  noButton.addEventListener('pointerdown', teaseNoButton);
  noButton.addEventListener('click', teaseNoButton);

  function celebrateHearts() {
    if (reduceMotion) return;
    for (let i = 0; i < 26; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'celebration-heart';
      particle.textContent = ['♥', '♡', '✦', '💗'][i % 4];
      particle.style.left = `${40 + Math.random() * 20}%`;
      particle.style.top = `${48 + Math.random() * 8}%`;
      particle.style.setProperty('--x', `${(Math.random() - 0.5) * 300}px`);
      particle.style.setProperty('--y', `${-90 - Math.random() * 230}px`);
      document.body.appendChild(particle);
      window.setTimeout(() => particle.remove(), 1600);
    }
  }

  yesButton.addEventListener('click', () => {
    if (accepted) return;
    accepted = true;
    actions.hidden = true;
    nudge.hidden = true;
    response.hidden = false;
    response.className = 'proposal-response response-yes';
    response.innerHTML = '<span class="response-icon">💍💗</span><strong>Yessss! You just made me the happiest person!</strong><span>I accept that beautiful yes with all my heart. Here’s to choosing each other, talking through everything, and building our future one happy step at a time. I can’t wait for all the little moments ahead, Ayra. 💞</span>';
    celebrateHearts();
  });
})();
