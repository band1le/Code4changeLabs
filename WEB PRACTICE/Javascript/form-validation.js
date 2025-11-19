// form-validation.js - Handles both Contact and Enquiry forms

class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validate()) {
                this.handleSubmit();
            }
        });

        // Real-time validation
        this.form.querySelectorAll('input, textarea, select').forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });
    }

    validate() {
        let isValid = true;
        const fields = this.form.querySelectorAll('input, textarea, select');
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        this.clearError(field);

        // Required field validation
        if (field.hasAttribute('required') && !field.value.trim()) {
            this.showError(field, 'This field is required');
            return false;
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showError(field, 'Please enter a valid email address');
                return false;
            }
        }

        // Phone number validation (basic)
        if (field.name === 'phone' && field.value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(field.value)) {
                this.showError(field, 'Please enter a valid phone number');
                return false;
            }
        }

        // Message length validation
        if (field.name === 'message' && field.value.length < 10) {
            this.showError(field, 'Message must be at least 10 characters long');
            return false;
        }

        return true;
    }

    showError(field, message) {
        field.style.borderColor = '#e74c3c';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 14px; margin-top: 5px;';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }

    clearError(field) {
        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    async handleSubmit() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            // For Formspree integration
            const formData = new FormData(this.form);
            
            const response = await fetch(this.form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                this.showSuccess();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            this.showError(this.form, 'Sorry, there was an error sending your message. Please try again.');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    showSuccess() {
        // Create success message
        const successHTML = `
            <div class="success-message" style="text-align: center; padding: 40px;">
                <h2 style="color: #27ae60;">✅ Thank You!</h2>
                <p>Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                <button onclick="window.location.href='index.html'" 
                        style="padding: 10px 20px; background: #2c3e50; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 15px;">
                    Return Home
                </button>
            </div>
        `;
        
        this.form.innerHTML = successHTML;
    }
}

// Initialize validators for specific forms
document.addEventListener('DOMContentLoaded', function() {
    // Contact form validation
    if (document.getElementById('contactForm')) {
        new FormValidator('contactForm');
    }

    // Enquiry form validation  
    if (document.getElementById('enquiryForm')) {
        new FormValidator('enquiryForm');
    }

    // About page form validation (if needed)
    if (document.getElementById('aboutForm')) {
        new FormValidator('aboutForm');
    }
});