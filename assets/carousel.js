document.addEventListener('DOMContentLoaded', function () {
  // 1. App Features Continuous Auto-Scroll Strip + Drag/Swipe
  const featuresStrip = document.getElementById('nsgFeaturesStrip');
  const featuresTrack = document.getElementById('nsgFeaturesTrack');

  if (featuresStrip && featuresTrack) {
    const originalCards = Array.from(featuresTrack.children);
    if (originalCards.length > 0 && !featuresTrack.dataset.cloned) {
      originalCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        featuresTrack.appendChild(clone);
      });
      featuresTrack.dataset.cloned = 'true';
    }

    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let paused = false;
    let resumeTimer = null;
    let scrollAccumulator = 0;

    function getLoopWidth() {
      return featuresTrack.scrollWidth / 2;
    }

    function normalizeStripScroll() {
      const half = getLoopWidth();
      if (half <= 0) return;
      if (featuresStrip.scrollLeft >= half) {
        featuresStrip.scrollLeft -= half;
      } else if (featuresStrip.scrollLeft < 0) {
        featuresStrip.scrollLeft += half;
      }
    }

    featuresStrip.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      paused = true;
      scrollAccumulator = 0;
      if (resumeTimer) clearTimeout(resumeTimer);
      startX = e.clientX;
      startScrollLeft = featuresStrip.scrollLeft;
    });

    window.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      featuresStrip.scrollLeft = startScrollLeft - (e.clientX - startX);
      normalizeStripScroll();
    });

    function releaseStripDrag() {
      if (!isDragging) return;
      isDragging = false;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 1200);
    }

    window.addEventListener('pointerup', releaseStripDrag);
    window.addEventListener('pointercancel', releaseStripDrag);
    featuresStrip.addEventListener('mouseenter', () => { paused = true; });
    featuresStrip.addEventListener('mouseleave', () => {
      if (!isDragging) paused = false;
    });

    function tickFeaturesStrip() {
      if (!paused && !isDragging && getLoopWidth() > 0) {
        scrollAccumulator += 0.7;
        if (scrollAccumulator >= 1) {
          const step = Math.floor(scrollAccumulator);
          featuresStrip.scrollLeft += step;
          scrollAccumulator -= step;
          normalizeStripScroll();
        }
      }
      requestAnimationFrame(tickFeaturesStrip);
    }

    requestAnimationFrame(tickFeaturesStrip);
  }

  // 2. Wonders of Guimba Spotlight Carousel (Auto-Rotate + Arrows + Click + Swipe)
  const wondersStage = document.getElementById('nsgWondersStage');
  const wondersTrack = document.getElementById('nsgWondersTrack');
  const wonderPrevBtn = document.getElementById('nsgWonderPrev');
  const wonderNextBtn = document.getElementById('nsgWonderNext');
  const wonderDotsContainer = document.getElementById('nsgWonderDots');

  if (wondersStage && wondersTrack) {
    const wonderCards = Array.from(wondersTrack.querySelectorAll('.nsg-spotlight-card'));
    const totalWonders = wonderCards.length;
    if (totalWonders === 0) return;

    let activeWonder = 0;
    let wonderTimer = null;

    if (wonderDotsContainer) {
      wonderDotsContainer.innerHTML = '';
    }

    const dots = wonderCards.map((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'nsg-wonder-dot';
      dot.setAttribute('aria-label', 'Go to wonder ' + (idx + 1));
      dot.addEventListener('click', () => {
        goToWonder(idx);
        startWonderAuto();
      });
      if (wonderDotsContainer) wonderDotsContainer.appendChild(dot);
      return dot;
    });

    function renderWonders() {
      const prevIdx = (activeWonder - 1 + totalWonders) % totalWonders;
      const nextIdx = (activeWonder + 1) % totalWonders;

      wonderCards.forEach((card, idx) => {
        card.classList.remove('is-center', 'is-side');
        card.style.order = '99';

        if (idx === prevIdx) {
          card.classList.add('is-side');
          card.style.order = '1';
        } else if (idx === activeWonder) {
          card.classList.add('is-center');
          card.style.order = '2';
        } else if (idx === nextIdx) {
          card.classList.add('is-side');
          card.style.order = '3';
        }
      });

      wondersTrack.classList.add('is-js-ready');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeWonder);
      });
    }

    function goToWonder(index) {
      activeWonder = (index + totalWonders) % totalWonders;
      renderWonders();
    }

    function nextWonder() {
      goToWonder(activeWonder + 1);
    }

    function prevWonder() {
      goToWonder(activeWonder - 1);
    }

    function stopWonderAuto() {
      if (wonderTimer) {
        clearInterval(wonderTimer);
        wonderTimer = null;
      }
    }

    function startWonderAuto() {
      stopWonderAuto();
      wonderTimer = setInterval(nextWonder, 3200);
    }

    if (wonderPrevBtn) {
      wonderPrevBtn.addEventListener('click', () => {
        prevWonder();
        startWonderAuto();
      });
    }

    if (wonderNextBtn) {
      wonderNextBtn.addEventListener('click', () => {
        nextWonder();
        startWonderAuto();
      });
    }

    wonderCards.forEach(card => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-wonder-index'));
        if (!Number.isNaN(idx)) {
          goToWonder(idx);
          startWonderAuto();
        }
      });
    });

    let swipeStartX = 0;
    let isSwiping = false;

    wondersStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.nsg-edge-arrow')) return;
      swipeStartX = e.clientX;
      isSwiping = true;
      stopWonderAuto();
    });

    window.addEventListener('pointerup', (e) => {
      if (!isSwiping) return;
      isSwiping = false;
      const deltaX = e.clientX - swipeStartX;
      if (Math.abs(deltaX) > 35) {
        if (deltaX < 0) nextWonder();
        else prevWonder();
      }
      startWonderAuto();
    });

    wondersStage.addEventListener('mouseenter', stopWonderAuto);
    wondersStage.addEventListener('mouseleave', startWonderAuto);

    renderWonders();
    startWonderAuto();
  }
});