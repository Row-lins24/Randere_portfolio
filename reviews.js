/* ============================================================
   reviews.js — Testimonial carousel with auto-cycle
   Add before </body>: <script src="reviews.js"></script>
   ============================================================ */

(function () {

    const slides   = document.querySelectorAll('.review-slide');
    const prevBtn  = document.getElementById('reviewPrev');
    const nextBtn  = document.getElementById('reviewNext');
    const dotsEl   = document.getElementById('reviewDots');

    if (!slides.length) return;

    let current   = 0;
    let autoTimer = null;
    const AUTO_DELAY = 5000; /* auto-advance every 5 seconds */

    /* ============================================================
       INIT
       ============================================================ */
    function init() {
        buildDots();
        goTo(0);
        startAuto();
    }

    /* ============================================================
       NAVIGATION
       ============================================================ */
    function goTo(index) {
        /* Clamp */
        if (index < 0) index = 0;
        if (index >= slides.length) index = slides.length - 1;

        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');

        current = index;

        updateButtons();
        updateDots();
        animateStars();
    }

    function updateButtons() {
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === slides.length - 1;
    }

    prevBtn.addEventListener('click', () => {
        goTo(current - 1);
        resetAuto();
    });

    nextBtn.addEventListener('click', () => {
        goTo(current + 1);
        resetAuto();
    });

    /* ── Touch / swipe ── */
    let touchStartX = 0;
    const track = document.getElementById('reviewsTrack');

    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) < 40) return;
        if (diff > 0) { goTo(current + 1); resetAuto(); }
        else          { goTo(current - 1); resetAuto(); }
    }, { passive: true });

    /* ============================================================
       DOTS
       ============================================================ */
    function buildDots() {
        dotsEl.innerHTML = '';
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'review-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
            dot.addEventListener('click', () => {
                goTo(i);
                resetAuto();
            });
            dotsEl.appendChild(dot);
        });
    }

    function updateDots() {
        dotsEl.querySelectorAll('.review-dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
    }

    /* ============================================================
       STAR ANIMATION
       Each star drops in with a small stagger on slide change
       ============================================================ */
    function animateStars() {
        const activeSlide = slides[current];
        const stars = activeSlide.querySelectorAll('.star');

        stars.forEach((star, i) => {
            star.style.opacity = '0';
            star.style.transform = 'translateY(-6px)';
            star.style.transition = 'none';

            setTimeout(() => {
                star.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                star.style.opacity = '1';
                star.style.transform = 'translateY(0)';
            }, i * 80); /* 80ms stagger per star */
        });
    }

    /* ============================================================
       AUTO-CYCLE
       Pauses on hover, resumes on mouse leave
       ============================================================ */
    function startAuto() {
        autoTimer = setInterval(() => {
            const next = current + 1 < slides.length ? current + 1 : 0;
            goTo(next);
            /* Re-enable prev/next buttons when wrapping around */
            updateButtons();
        }, AUTO_DELAY);
    }

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    /* Pause on hover */
    const carousel = document.querySelector('.reviews-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
        carousel.addEventListener('mouseleave', () => {
            clearInterval(autoTimer);
            startAuto();
        });
    }

    /* ── Run ── */
    init();

})();
