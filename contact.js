/* ============================================================
   contact.js — Form validation + submission feedback
   Add before </body>: <script src="contact.js"></script>
   ============================================================ */

(function () {

    const form       = document.getElementById('contactForm');
    const submitBtn  = document.getElementById('submitBtn');
    const feedback   = document.getElementById('formFeedback');

    if (!form) return;

    /* ── Field refs ── */
    const fields = {
        firstName: document.getElementById('firstName'),
        lastName:  document.getElementById('lastName'),
        email:     document.getElementById('email'),
        phone:     document.getElementById('phone'),     /* optional */
        message:   document.getElementById('message'),
    };

    /* ============================================================
       VALIDATION RULES
       ============================================================ */
    const rules = {
        firstName: {
            required: true,
            message: 'First name is required.'
        },
        lastName: {
            required: true,
            message: 'Last name is required.'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Enter a valid email address.'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Message must be at least 10 characters.'
        }
        /* phone is optional — no rule entry */
    };

    /* ── Validate a single field, return true if valid ── */
    function validateField(name) {
        const input = fields[name];
        const rule  = rules[name];
        const errorEl = input.parentElement.querySelector('.field-error');

        if (!rule) return true; /* optional field */

        const val = input.value.trim();
        let valid = true;
        let msg   = '';

        if (rule.required && !val) {
            valid = false;
            msg   = rule.message;
        } else if (rule.pattern && val && !rule.pattern.test(val)) {
            valid = false;
            msg   = rule.message;
        } else if (rule.minLength && val.length < rule.minLength) {
            valid = false;
            msg   = rule.message;
        }

        if (valid) {
            input.classList.remove('invalid');
            if (errorEl) errorEl.textContent = '';
        } else {
            input.classList.add('invalid');
            if (errorEl) errorEl.textContent = msg;
        }

        return valid;
    }

    /* ── Live validation on blur (after user leaves field) ── */
    Object.keys(rules).forEach(name => {
        const input = fields[name];
        if (!input) return;
        input.addEventListener('blur', () => validateField(name));
        /* Clear invalid state as user types */
        input.addEventListener('input', () => {
            if (input.classList.contains('invalid')) validateField(name);
        });
    });

    /* ============================================================
       FORM SUBMISSION
       NOTE: This currently simulates a successful send.
       To wire up a real backend, replace the setTimeout block
       with a fetch() call to your API endpoint or a service
       like Formspree / EmailJS.
       ============================================================ */
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        /* Validate all fields */
        const valid = Object.keys(rules).map(validateField).every(Boolean);
        if (!valid) return;

        /* Loading state */
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        feedback.textContent = '';
        feedback.className = 'form-feedback';

        /* ── Simulated send — replace with real fetch() ──
           Example with Formspree:

           const response = await fetch('https://formspree.io/f/YOUR_ID', {
               method: 'POST',
               headers: { 'Accept': 'application/json' },
               body: new FormData(form)
           });
           const ok = response.ok;
        ── */
        await new Promise(res => setTimeout(res, 1400)); /* simulate network */
        const ok = true; /* swap with response.ok from real fetch */

        /* Reset loading state */
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        if (ok) {
            feedback.textContent = '✓ Message sent — I\'ll get back to you shortly.';
            feedback.classList.add('success');
            form.reset();
            /* Clear any lingering invalid states */
            Object.values(fields).forEach(f => f && f.classList.remove('invalid'));
        } else {
            feedback.textContent = 'Something went wrong. Try emailing me directly.';
            feedback.classList.add('error');
        }
    });

})();
