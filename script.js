document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const termsTrigger = document.getElementById('terms-trigger');
    const feedback = document.getElementById('form-feedback');

    // ERROR 3.2: Predictability - Change of context on focus/interaction
    // This checkbox will trigger form submission immediately when checked,
    // which is unexpected for many users, especially screen reader users.
    termsTrigger.addEventListener('change', () => {
        if (termsTrigger.checked) {
            alert('Enviant dades automàticament...');
            form.submit();
        }
    });

    // Handle form submission (mock)
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        // ERROR 3.3: Input Assistance - Unclear error messages
        // Instead of saying "Email is required" or "Format is invalid",
        // we just show a generic code or vague message.
        if (!name || !email) {
            feedback.style.color = 'red'; // ERROR 1.4: Color only error indicator
            feedback.textContent = 'Error 404: Dades no vàlides';
            return;
        }

        feedback.style.color = 'green';
        feedback.textContent = 'Gràcies per registrar-te! Ens posarem en contacte aviat.';
    });

    // Smooth scroll for navigation (though tabindex is broken)
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
