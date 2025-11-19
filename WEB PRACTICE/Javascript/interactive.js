// interactive.js - Accordions, tabs, and interactive components

class Accordion {
    constructor(containerSelector) {
        this.accordions = document.querySelectorAll(containerSelector);
        this.init();
    }

    init() {
        this.accordions.forEach(accordion => {
            const headers = accordion.querySelectorAll('.accordion-header');
            
            headers.forEach(header => {
                header.addEventListener('click', () => {
                    this.toggleAccordion(header);
                });
            });
        });
    }

    toggleAccordion(header) {
        const content = header.nextElementSibling;
        const isActive = content.classList.contains('active');
        
        // Close all accordions in the same container
        const allContents = header.parentNode.parentNode.querySelectorAll('.accordion-content');
        allContents.forEach(item => {
            item.classList.remove('active');
            item.previousElementSibling.setAttribute('aria-expanded', 'false');
        });
        
        // Open clicked one if it wasn't active
        if (!isActive) {
            content.classList.add('active');
            header.setAttribute('aria-expanded', 'true');
        }
    }
}

// Modal functionality
class Modal {
    constructor(triggerSelector, modalId) {
        this.triggers = document.querySelectorAll(triggerSelector);
        this.modal = document.getElementById(modalId);
        this.init();
    }

    init() {
        this.triggers.forEach(trigger => {
            trigger.addEventListener('click', () => this.openModal());
        });

        // Close modal on X button
        if (this.modal) {
            const closeBtn = this.modal.querySelector('.close-modal');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeModal());
            }

            // Close modal on outside click
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });

            // Close modal on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.modal.style.display === 'block') {
                    this.closeModal();
                }
            });
        }
    }

    openModal() {
        if (this.modal) {
            this.modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }
    }

    closeModal() {
        if (this.modal) {
            this.modal.style.display = 'none';
            document.body.style.overflow = ''; // Restore scrolling
        }
    }
}

// Initialize interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize accordions
    if (document.querySelector('.accordion')) {
        new Accordion('.accordion');
    }

    // Initialize modals (if you add any)
    if (document.querySelector('.modal-trigger')) {
        new Modal('.modal-trigger', 'exampleModal');
    }
});