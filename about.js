/* ============================================================
   about.js — Tab switching logic for About section
   Add before </body>: <script src="about.js"></script>
   ============================================================ */

(function () {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;

            /* Deactivate all tabs and panels */
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(p => p.classList.remove('active'));

            /* Activate clicked tab and matching panel */
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            document.getElementById('tab-' + target).classList.add('active');
        });
    });
})();
