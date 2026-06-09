/* ============================================================
   skills.js — Category filtering + progress bar animations
   Add before </body>: <script src="skills.js"></script>
   ============================================================ */

(function () {

    const tabBtns   = document.querySelectorAll('.skill-tab-btn');
    const cards     = document.querySelectorAll('.skill-card');
    const skillFills = document.querySelectorAll('.skill-fill');

    if (!tabBtns.length) return;

    /* ============================================================
       PROGRESS BAR ANIMATION
       Triggered once when the skills section enters the viewport.
       Uses IntersectionObserver so bars only animate when visible.
       ============================================================ */
    function animateBars() {
        skillFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            if (targetWidth) {
                /* Small delay staggers the bars visually */
                setTimeout(() => {
                    fill.style.width = targetWidth + '%';
                }, 100);
            }
        });
    }

    /* Observe the skills section — animate bars on first intersection */
    const section = document.getElementById('skills');
    let barsAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !barsAnimated) {
                animateBars();
                barsAnimated = true;
                observer.disconnect(); /* only need to fire once */
            }
        });
    }, { threshold: 0.15 }); /* trigger when 15% of section is visible */

    if (section) observer.observe(section);

    /* ============================================================
       CATEGORY FILTERING
       ============================================================ */
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;

            /* Update tab active state */
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            /* Filter cards */
            cards.forEach((card, i) => {
                const cardCategory = card.dataset.category;
                const matches = category === 'all' || cardCategory === category;

                if (matches) {
                    card.classList.remove('hidden');
                    /* Stagger re-entrance animation */
                    card.style.animationDelay = (i * 0.03) + 's';
                    /* Re-trigger animation by cloning — simplest approach */
                    card.style.animation = 'none';
                    /* Force reflow */
                    void card.offsetWidth;
                    card.style.animation = '';
                } else {
                    card.classList.add('hidden');
                }
            });

            /* Re-animate bars for newly visible cards */
            if (barsAnimated) animateBars();
        });
    });

})();
