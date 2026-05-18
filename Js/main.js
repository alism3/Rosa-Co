// ========================
//   SHOW SUCCESS MESSAGE AT TOP IF FLAG IS SET -- BOOKING SUCCESS
// ========================
if (localStorage.getItem('bookingSuccess') === '1') {
    const topMsg = document.getElementById('topSuccessMessage');
    if (topMsg) {
        topMsg.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        localStorage.removeItem('bookingSuccess');
    }
}

// ========================
//   SHOW SUCCESS MESSAGE AT TOP IF FLAG IS SET -- CONTACT SUCCESS
// ========================
if (localStorage.getItem('contactSuccess') === '1') {
    const topMsg = document.getElementById('topContactSuccess');
    if (topMsg) {
        topMsg.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        localStorage.removeItem('contactSuccess');
    }
}

/* ========================
   MENU PAGE — FILTER FUNCTIONALITY FOR MENU ITEMS
======================== */
document.addEventListener('DOMContentLoaded', function () {
    // ... rest of your code ...
});

/* ========================
   MENU PAGE — FILTER FUNCTIONALITY FOR MENU ITEMS
======================== */

document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove 'active' class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' class to clicked button
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

/* ========================
   GALLERY PAGE — LIGHTBOX FUNCTIONALITY FOR GALLERY IMAGES
======================== */

const galleryImages = document.querySelectorAll('.gallery-img');

if (galleryImages.length > 0) {

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let currentIndex = 0;

    // Build array of image sources
    const imgSources = [];
    galleryImages.forEach(function(img) {
        imgSources.push(img.src);
    });

    // Open lightbox on image click
    galleryImages.forEach(function(img) {
        img.addEventListener('click', function() {
            currentIndex = parseInt(this.getAttribute('data-index'));
            lightboxImg.src = imgSources[currentIndex];
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close on overlay click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Previous image
    lightboxPrev.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + imgSources.length) 
                       % imgSources.length;
        lightboxImg.src = imgSources[currentIndex];
    });

    // Next image
    lightboxNext.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % imgSources.length;
        lightboxImg.src = imgSources[currentIndex];
    });

    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.key === 'ArrowRight') {
            currentIndex = (currentIndex + 1) % imgSources.length;
            lightboxImg.src = imgSources[currentIndex];
        }
        if (e.key === 'ArrowLeft') {
            currentIndex = (currentIndex - 1 + imgSources.length) 
                           % imgSources.length;
            lightboxImg.src = imgSources[currentIndex];
        }
    });
}

// Form validation for booking form

/* ========================
   BOOKING PAGE — FORM VALIDATION
======================== */
const rosaForm = document.getElementById('rosaForm');

if (rosaForm) {

    // CHARACTER COUNTER for textarea
    const eventDetails = document.getElementById('eventDetails');
    const charCount = document.getElementById('charCount');

    eventDetails.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = count + ' / 500 characters';
        if (count > 500) {
            charCount.style.color = '#c0392b';
        } else {
            charCount.style.color = '';
        }
    });

    // FORM SUBMISSION + VALIDATION
    rosaForm.addEventListener('submit', function(e) {
        e.preventDefault();

        let isValid = true;

        // Helper functions
        function showError(inputId, errorId) {
            document.getElementById(inputId)
                    .classList.add('error');
            document.getElementById(errorId)
                    .classList.add('visible');
            isValid = false;
        }

        function clearError(inputId, errorId) {
            document.getElementById(inputId)
                    .classList.remove('error');
            document.getElementById(errorId)
                    .classList.remove('visible');
        }

        // Validate Full Name
        const fullName = document.getElementById('fullName');
        if (fullName.value.trim() === '') {
            showError('fullName', 'fullNameError');
        } else {
            clearError('fullName', 'fullNameError');
        }

        // Validate Email
        const email = document.getElementById('emailAddress');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            showError('emailAddress', 'emailError');
        } else {
            clearError('emailAddress', 'emailError');
        }

        // Validate Phone
        const phone = document.getElementById('phoneNumber');
        if (phone.value.trim() === '') {
            showError('phoneNumber', 'phoneError');
        } else {
            clearError('phoneNumber', 'phoneError');
        }

        // Validate Service
        const service = document.getElementById('serviceType');
        if (service.value === '') {
            showError('serviceType', 'serviceError');
        } else {
            clearError('serviceType', 'serviceError');
        }

        // Validate Date — must be in the future
        const eventDate = document.getElementById('eventDate');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(eventDate.value);
        if (!eventDate.value || selectedDate <= today) {
            showError('eventDate', 'dateError');
        } else {
            clearError('eventDate', 'dateError');
        }

        // Validate Guests
        const guests = document.getElementById('guestCount');
        if (guests.value === '' || guests.value < 1) {
            showError('guestCount', 'guestError');
        } else {
            clearError('guestCount', 'guestError');
        }

        if (isValid) {
            localStorage.setItem('bookingSuccess', '1');
            window.location.reload();
        }
    });
}       

/* ========================
   CONTACT PAGE — FORM
======================== */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Optionally: add validation here
        localStorage.setItem('contactSuccess', '1');
        window.location.reload();
    });
}