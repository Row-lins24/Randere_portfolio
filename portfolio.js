/* ============================================================
   portfolio.js — Carousel, See More, and Mobile Drawer logic
   Add before </body>: <script src="portfolio.js"></script>
   ============================================================ */

(function () {

    /* ── State ── */
    const INITIAL_VISIBLE = 3;  // slides shown before "See More"
    let currentIndex = 0;
    let unlockedCount = INITIAL_VISIBLE; // grows when See More is clicked
    let visibleSlides = []; // array of slide elements currently in play

    /* ── DOM refs ── */
    const track      = document.getElementById('carouselTrack');
    const prevBtn    = document.getElementById('prevBtn');
    const nextBtn    = document.getElementById('nextBtn');
    const dotsEl     = document.getElementById('carouselDots');
    const seeMoreBtn = document.getElementById('seeMoreBtn');

    /* All slides in DOM order */
    const allSlides = Array.from(track.querySelectorAll('.carousel-slide'));

    /* ============================================================
       INIT
       ============================================================ */
    function init() {
        /* Unlock first 3 slides — remove slide-hidden from them */
        allSlides.forEach((slide, i) => {
            if (i < INITIAL_VISIBLE) {
                slide.classList.remove('slide-hidden');
                slide.removeAttribute('aria-hidden');
            }
        });

        buildVisibleList();
        goTo(0);
        buildDots();
        attachDrawerListeners();
    }

    /* ============================================================
       BUILD VISIBLE LIST
       Visible = slides that are NOT .slide-hidden
       ============================================================ */
    function buildVisibleList() {
        visibleSlides = allSlides.filter(s => !s.classList.contains('slide-hidden'));
    }

    /* ============================================================
       NAVIGATION
       ============================================================ */
    function goTo(index) {
        /* Clamp index */
        if (index < 0) index = 0;
        if (index >= visibleSlides.length) index = visibleSlides.length - 1;

        /* Hide all, show target */
        visibleSlides.forEach(s => s.classList.remove('active'));
        visibleSlides[index].classList.add('active');

        currentIndex = index;

        updateButtons();
        updateDots();
    }

    function updateButtons() {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === visibleSlides.length - 1;
    }

    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    /* ── Keyboard navigation ── */
    document.addEventListener('keydown', e => {
        /* Only fire if portfolio section is in view */
        const section = document.getElementById('portfolio');
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;

        if (e.key === 'ArrowLeft')  goTo(currentIndex - 1);
        if (e.key === 'ArrowRight') goTo(currentIndex + 1);
    });

    /* ── Touch / swipe support ── */
    let touchStartX = 0;

    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) < 40) return; // ignore tiny movements
        if (diff > 0) goTo(currentIndex + 1); // swipe left → next
        else          goTo(currentIndex - 1); // swipe right → prev
    }, { passive: true });

    /* ============================================================
       DOTS
       ============================================================ */
    function buildDots() {
        dotsEl.innerHTML = '';
        visibleSlides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'dot' + (i === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', 'Go to project ' + (i + 1));
            dot.addEventListener('click', () => goTo(i));
            dotsEl.appendChild(dot);
        });
    }

    function updateDots() {
        const dots = dotsEl.querySelectorAll('.dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    /* ============================================================
       SEE MORE — unlock hidden slides
       ============================================================ */
    seeMoreBtn.addEventListener('click', () => {
        const hiddenSlides = allSlides.filter(s => s.classList.contains('slide-hidden'));

        if (hiddenSlides.length === 0) {
            /* Nothing left to reveal — hide the button */
            seeMoreBtn.classList.add('hidden');
            return;
        }

        /* Unlock all remaining hidden slides */
        hiddenSlides.forEach(slide => {
            slide.classList.remove('slide-hidden');
            slide.removeAttribute('aria-hidden');
            unlockedCount++;
        });

        /* Rebuild carousel with new slides */
        buildVisibleList();
        buildDots();
        goTo(currentIndex); /* stay on current slide */

        /* Update button state */
        seeMoreBtn.innerHTML = `
            See Less
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
            </svg>`;
        seeMoreBtn.classList.add('expanded');

        /* Bind collapse on next click */
        seeMoreBtn.removeEventListener('click', arguments.callee);
        seeMoreBtn.addEventListener('click', collapseSlides);
    });

    /* Collapse back to initial 3 */
    function collapseSlides() {
        allSlides.forEach((slide, i) => {
            if (i >= INITIAL_VISIBLE) {
                slide.classList.add('slide-hidden');
                slide.setAttribute('aria-hidden', 'true');
            }
        });

        buildVisibleList();
        buildDots();
        goTo(0);

        seeMoreBtn.innerHTML = `
            See More
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
            </svg>`;
        seeMoreBtn.classList.remove('expanded');

        /* Scroll back up to portfolio section */
        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });

        seeMoreBtn.removeEventListener('click', collapseSlides);
        seeMoreBtn.addEventListener('click', revealSlides);
    }

    /* Named function for re-binding See More after collapse */
    function revealSlides() {
        const hiddenSlides = allSlides.filter(s => s.classList.contains('slide-hidden'));
        hiddenSlides.forEach(slide => {
            slide.classList.remove('slide-hidden');
            slide.removeAttribute('aria-hidden');
        });

        buildVisibleList();
        buildDots();
        goTo(currentIndex);

        seeMoreBtn.innerHTML = `
            See Less
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
            </svg>`;
        seeMoreBtn.classList.add('expanded');

        seeMoreBtn.removeEventListener('click', revealSlides);
        seeMoreBtn.addEventListener('click', collapseSlides);
    }

    /* ============================================================
       MOBILE DRAWER
       Tapping the pull-tab on the image slides description up
       ============================================================ */
    function attachDrawerListeners() {
        allSlides.forEach(slide => {
            const tab  = slide.querySelector('.drawer-tab');
            const desc = slide.querySelector('.slide-desc');
            if (!tab || !desc) return;

            tab.addEventListener('click', () => {
                const isOpen = desc.classList.contains('drawer-open');

                if (isOpen) {
                    desc.classList.remove('drawer-open');
                    tab.setAttribute('aria-expanded', 'false');
                    /* Reset arrow direction via CSS */
                } else {
                    desc.classList.add('drawer-open');
                    tab.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    /* ── Run ── */
    init();

})();
