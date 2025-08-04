document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    // Adds a 'scrolled' class to the header when the page is scrolled down.
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Hamburger Menu for Mobile ---
    // Toggles the navigation menu and hamburger icon on mobile view.
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animates the hamburger icon into a close icon ('X')
        const icon = hamburger.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Closes the mobile navigation menu when a link is clicked.
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // --- Smooth Scroll Animation for Sections ---
    // Uses Intersection Observer to fade in sections as they enter the viewport.
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    }, {
        threshold: 0.1 // Triggers when 10% of the section is visible
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- Property Filtering/Searching ---
    // Filters property cards based on the text entered in the search input.
    const propertySearch = document.getElementById('propertySearch');
    const propertyCards = document.querySelectorAll('.property-card');

    propertySearch.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        propertyCards.forEach(card => {
            const location = card.dataset.location.toLowerCase();
            const title = card.querySelector('h3').textContent.toLowerCase();

            // Shows the card if the search term is in the location or title.
            if (location.includes(searchTerm) || title.includes(searchTerm)) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });

    // --- Contact Form Validation ---
    // Validates the name, email, and message fields before submission.
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the form from submitting the traditional way
        let isValid = true;

        // Validate Name: must not be empty.
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Validate Email: must not be empty and must be a valid format.
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email is required.');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address.');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Validate Message: must not be empty.
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message cannot be empty.');
            isValid = false;
        } else {
            clearError(messageInput);
        }

        // If all fields are valid, show a success message and reset the form.
        if (isValid) {
            alert('Thank you for your message! We will get back to you shortly.');
            contactForm.reset();
            // In a real-world application, you would send form data to a server here.
        }
    });

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        errorMessage.textContent = message;
        input.style.borderColor = '#d9534f'; // A red color for errors
    }

    function clearError(input) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        errorMessage.textContent = '';
        input.style.borderColor = '#ccc';
    }

   
});
