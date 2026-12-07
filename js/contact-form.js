/**
 * Contact form handler for Netlify Forms.
 *
 * The form itself is a native HTML POST (name="contact", data-netlify="true",
 * action="./thank-you.html"), so it still works without JavaScript. This script
 * adds inline validation, a loading state, double-submit protection and an
 * error message. It submits with a URL-encoded POST to "/" - the request format
 * Netlify Forms expects for JavaScript submissions - and only redirects to the
 * thank-you page after Netlify answers with a success status.
 */
document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form[name="contact"]');

    if (!form) return; // Exit if not on contact page

    // Only disable native validation once this script actually runs. The
    // inline cyberpunk errors replace it, while visitors without JavaScript
    // still get the browser's required/type/minlength checks.
    form.noValidate = true;

    const submitButton = form.querySelector('.transmit-btn');
    const defaultButtonLabel = submitButton ? submitButton.innerHTML : '';
    const honeypot = form.querySelector('[name="bot-field"]');
    const formName = form.getAttribute('name') || 'contact';

    const fields = [
        {
            input: document.getElementById('contact-name'),
            label: 'Full name',
            min: 2,
            max: 80,
            messages: {
                empty: 'Enter your full name.',
                short: 'Full name must be at least 2 characters.',
                long: 'Full name must be 80 characters or fewer.'
            }
        },
        {
            input: document.getElementById('contact-email'),
            label: 'Email address',
            type: 'email',
            max: 254,
            messages: {
                empty: 'Enter your email address.',
                invalid: 'Enter a valid email address, e.g. name@domain.com.',
                long: 'Email address must be 254 characters or fewer.'
            }
        },
        {
            input: document.getElementById('contact-subject'),
            label: 'Subject',
            min: 2,
            max: 120,
            messages: {
                empty: 'Enter a subject.',
                short: 'Subject must be at least 2 characters.',
                long: 'Subject must be 120 characters or fewer.'
            }
        },
        {
            input: document.getElementById('contact-message'),
            label: 'Message',
            min: 10,
            max: 4000,
            messages: {
                empty: 'Enter your message.',
                short: 'Message must be at least 10 characters.',
                long: 'Message must be 4000 characters or fewer.'
            }
        }
    ].filter(function (field) {
        return field.input;
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    let submitting = false;

    // --- ERROR DISPLAY ---
    function errorIdFor(field) {
        return field.input.id + '-error';
    }

    function clearFieldError(field) {
        const existing = document.getElementById(errorIdFor(field));
        if (existing) existing.remove();
        field.input.classList.remove('input-error');
        field.input.removeAttribute('aria-invalid');

        if (field.input.getAttribute('aria-describedby') === errorIdFor(field)) {
            field.input.removeAttribute('aria-describedby');
        }
    }

    function setFieldError(field, message) {
        clearFieldError(field);

        field.input.classList.add('input-error');
        field.input.setAttribute('aria-invalid', 'true');

        const error = document.createElement('p');
        error.className = 'field-error';
        error.id = errorIdFor(field);
        error.textContent = message;

        field.input.setAttribute('aria-describedby', errorIdFor(field));
        field.input.parentElement.appendChild(error);
    }

    // --- VALIDATION ---
    function validateField(field) {
        const value = field.input.value.trim();

        clearFieldError(field);

        if (value === '') {
            setFieldError(field, field.messages.empty);
            return false;
        }

        if (field.type === 'email' && !emailPattern.test(value)) {
            setFieldError(field, field.messages.invalid);
            return false;
        }

        if (field.min && value.length < field.min) {
            setFieldError(field, field.messages.short);
            return false;
        }

        if (field.max && value.length > field.max) {
            setFieldError(field, field.messages.long);
            return false;
        }

        field.input.classList.add('input-valid');
        return true;
    }

    function clearAllErrors() {
        fields.forEach(function (field) {
            clearFieldError(field);
            field.input.classList.remove('input-valid');
        });
        clearMessage();
    }

    // --- FEEDBACK MESSAGE ---
    function clearMessage() {
        const existing = form.querySelector('.form-message');
        if (existing) existing.remove();
    }

    function showMessage(type, text) {
        clearMessage();

        const message = document.createElement('div');
        message.className = 'form-message ' + type + '-message';
        message.setAttribute('role', type === 'error' ? 'alert' : 'status');
        message.textContent = text;

        form.appendChild(message);
    }

    // --- LOADING STATE / DOUBLE SUBMIT PROTECTION ---
    function setLoading(isLoading) {
        if (submitButton) {
            submitButton.disabled = isLoading;
            submitButton.innerHTML = isLoading ? '[ TRANSMITTING... ]' : defaultButtonLabel;
        }
        form.setAttribute('aria-busy', isLoading ? 'true' : 'false');
    }

    // --- EVENTS ---
    fields.forEach(function (field) {
        field.input.addEventListener('blur', function () {
            if (field.input.value.trim() !== '') validateField(field);
        });

        field.input.addEventListener('input', function () {
            if (field.input.classList.contains('input-error')) {
                validateField(field);
            }
        });
    });

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        if (submitting) return;

        clearAllErrors();

        let firstInvalid = null;
        fields.forEach(function (field) {
            if (!validateField(field) && !firstInvalid) {
                firstInvalid = field.input;
            }
        });

        if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalid.focus();
            return;
        }

        // Honeypot filled: silently drop the submission without contacting Netlify.
        if (honeypot && honeypot.value.trim() !== '') {
            window.location.assign(form.getAttribute('action') || './thank-you.html');
            return;
        }

        submitting = true;
        setLoading(true);
        clearMessage();

        try {
            const body = new URLSearchParams(new FormData(form));
            body.set('form-name', formName);

            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: body.toString()
            });

            if (!response.ok) {
                throw new Error('UPLINK_REJECTED_' + response.status);
            }

            // Netlify accepted the submission; only now leave for the success page.
            window.location.assign(form.getAttribute('action') || './thank-you.html');
        } catch (error) {
            submitting = false;
            setLoading(false);
            showMessage(
                'error',
                'TRANSMISSION FAILED — the message was not delivered. Check your connection and try again, or use EMAIL_UPLINK to contact directly.'
            );
            console.error('Contact form error:', error);
        }
    });
});
