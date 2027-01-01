(() => {
  // The letter opens first, just like a little envelope delivered to Ayra.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.getElementById('letter-intro');
  const envelope = document.getElementById('opening-envelope');
  const openLetterButton = document.getElementById('open-letter');

  if (intro && envelope && openLetterButton) {
    document.body.classList.add('intro-active');
    openLetterButton.addEventListener('click', () => {
      if (openLetterButton.disabled) return;
      openLetterButton.disabled = true;
      openLetterButton.textContent = 'A little love, coming right up…';
      envelope.classList.add('is-open');
      intro.classList.add('is-opening');
      window.setTimeout(() => {
        intro.classList.add('is-leaving');
        document.body.classList.remove('intro-active');
        window.setTimeout(() => {
          intro.hidden = true;
          intro.setAttribute('aria-hidden', 'true');
          intro.remove();
        }, 850);
      }, reduceMotion ? 80 : 1250);
    });
  }

  // Soft reveal animations as each part of the story enters the screen.
  const revealTargets = document.querySelectorAll(
    '.hero-copy, .hero-art, .letter-section .letter-layout, .section-heading, .timeline-item, .aiza-note, .proposal-content, .footer'
  );
  revealTargets.forEach((element) => element.classList.add('reveal-item'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  // Floating hearts and petals, kept light for Android phones.
  const heartsLayer = document.querySelector('.floating-hearts');
  if (heartsLayer && !reduceMotion) {
    const symbols = ['♡', '♥', '✧', '✿', '❀'];
    const count = window.matchMedia('(max-width: 600px)').matches ? 6 : 11;
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = symbols[i % symbols.length];
      heart.style.left = (5 + Math.random() * 90) + '%';
      heart.style.animationDelay = (Math.random() * 12) + 's';
      heart.style.animationDuration = (15 + Math.random() * 10) + 's';
      heart.style.fontSize = (12 + Math.random() * 13) + 'px';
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

  function showNiceTry() {
    const rect = noButton.getBoundingClientRect();
    const bubble = document.createElement('span');
    bubble.className = 'nice-try-float';
    bubble.textContent = 'Nice try! 😂';
    bubble.setAttribute('aria-hidden', 'true');
    bubble.style.left = Math.min(window.innerWidth - 132, Math.max(8, rect.left + rect.width / 2 - 48)) + 'px';
    bubble.style.top = Math.max(8, rect.top - 38) + 'px';
    document.body.appendChild(bubble);
    window.setTimeout(() => bubble.remove(), 1450);
  }

  function teaseNoButton(event) {
    if (accepted) return;
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    actions.classList.add('is-teasing');
    noButton.classList.add('is-running');
    // The button keeps saying No. The playful "Nice try!" floats separately.
    noButton.textContent = 'No 🤍';
    nudge.hidden = false;
    nudge.textContent = 'Think again from the heart, Ayra! 💗';

    const maxLeft = Math.max(0, actions.clientWidth - noButton.offsetWidth);
    const maxTop = Math.max(0, actions.clientHeight - noButton.offsetHeight);
    const yesRect = yesButton.getBoundingClientRect();
    const parentRect = actions.getBoundingClientRect();
    const corners = [
      { left: 4, top: 4 },
      { left: maxLeft - 4, top: 4 },
      { left: 4, top: maxTop - 4 },
      { left: maxLeft - 4, top: maxTop - 4 }
    ];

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

    noButton.style.left = Math.max(0, chosen.left) + 'px';
    noButton.style.top = Math.max(0, chosen.top) + 'px';
    dodgeCount += 1;
    window.setTimeout(showNiceTry, 190);
  }

  // Desktop: dodge on approach. Touchscreens: dodge on contact.
  noButton.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') teaseNoButton(event);
  });
  noButton.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') teaseNoButton(event);
  });
  noButton.addEventListener('click', (event) => {
    if (event.detail === 0) teaseNoButton(event);
  });

  function celebrateHearts() {
    if (reduceMotion) return;
    for (let i = 0; i < 34; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'celebration-heart';
      particle.textContent = ['♥', '♡', '✦', '💗', '✧'][i % 5];
      particle.style.left = (40 + Math.random() * 20) + '%';
      particle.style.top = (48 + Math.random() * 8) + '%';
      particle.style.setProperty('--x', ((Math.random() - 0.5) * 340) + 'px');
      particle.style.setProperty('--y', (-100 - Math.random() * 250) + 'px');
      document.body.appendChild(particle);
      window.setTimeout(() => particle.remove(), 1700);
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
