// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initializeBookingSystem();
    initializeFeedbackSystem();
    initializeCallTracker();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeFormValidation();
    initializeGalleryLightbox();
    initializeDateRestrictions();
    
    // Track page view
    trackPageView();
});

// Booking System
function initializeBookingSystem() {
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                message: document.getElementById('message').value
            };
            
            // Validate form
            if (!validateBookingForm(formData)) {
                return;
            }
            
            // Show loading state
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Booking...';
            submitBtn.disabled = true;
            
            // Simulate booking process (in real app, this would be an API call)
            setTimeout(() => {
                // Store booking in localStorage
                saveBooking(formData);
                
                // Show success message
                showNotification('Appointment booked successfully! We will contact you soon.', 'success');
                
                // Reset form
                appointmentForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Track booking event
                trackBooking(formData);
                
                // Send confirmation email (simulation)
                sendBookingConfirmation(formData);
            }, 2000);
        });
    }
}

// Feedback System
function initializeFeedbackSystem() {
    const feedbackForm = document.getElementById('feedbackForm');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('reviewName').value,
                email: document.getElementById('reviewEmail').value,
                rating: document.getElementById('rating').value,
                review: document.getElementById('reviewText').value
            };
            
            // Validate form
            if (!validateFeedbackForm(formData)) {
                return;
            }
            
            // Show loading state
            const submitBtn = feedbackForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
            submitBtn.disabled = true;
            
            // Simulate submission process
            setTimeout(() => {
                // Save feedback
                saveFeedback(formData);
                
                // Add new review to the page
                addReviewToPage(formData);
                
                // Show success message
                showNotification('Thank you for your feedback!', 'success');
                
                // Reset form
                feedbackForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Track feedback event
                trackFeedback(formData);
            }, 1500);
        });
    }
}

// Call Tracker
function initializeCallTracker() {
    const callButton = document.getElementById('callButton');
    
    if (callButton) {
        callButton.addEventListener('click', function(e) {
            // Track call attempt
            trackCallAttempt();
            
            // Log call event
            console.log('Call button clicked - tracking call attempt');
            
            // In a real implementation, you might want to:
            // 1. Send this data to your analytics service
            // 2. Store in your database
            // 3. Trigger a CRM event
        });
    }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animations on Scroll
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.service-card, .gallery-item, .special-card, .review-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Form Validation
function initializeFormValidation() {
    // Add real-time validation
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
}

// Gallery Lightbox
function initializeGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const modal = createImageModal(img.src, img.alt);
            document.body.appendChild(modal);
            
            // Show modal with animation
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });
    });
}

// Date Restrictions
function initializeDateRestrictions() {
    const dateInput = document.getElementById('date');
    
    if (dateInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        // Set maximum date to 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
    }
}

// Validation Functions
function validateBookingForm(data) {
    let isValid = true;
    
    // Name validation
    if (data.name.length < 2) {
        showFieldError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Phone validation
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.phone) || data.phone.length < 10) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Service validation
    if (!data.service) {
        showFieldError('service', 'Please select a service');
        isValid = false;
    }
    
    // Date validation
    if (!data.date) {
        showFieldError('date', 'Please select a date');
        isValid = false;
    }
    
    // Time validation
    if (!data.time) {
        showFieldError('time', 'Please select a time');
        isValid = false;
    }
    
    return isValid;
}

function validateFeedbackForm(data) {
    let isValid = true;
    
    // Name validation
    if (data.name.length < 2) {
        showFieldError('reviewName', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFieldError('reviewEmail', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Rating validation
    if (!data.rating) {
        showFieldError('rating', 'Please select a rating');
        isValid = false;
    }
    
    // Review validation
    if (data.review.length < 10) {
        showFieldError('reviewText', 'Review must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    switch(field.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
            break;
        case 'tel':
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            isValid = phoneRegex.test(value) && value.length >= 10;
            break;
        default:
            isValid = value.length >= (field.hasAttribute('minlength') ? field.getAttribute('minlength') : 2);
    }
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
    }
    
    return isValid;
}

// Storage Functions
function saveBooking(bookingData) {
    let bookings = JSON.parse(localStorage.getItem('salonBookings') || '[]');
    bookingData.id = Date.now();
    bookingData.timestamp = new Date().toISOString();
    bookings.push(bookingData);
    localStorage.setItem('salonBookings', JSON.stringify(bookings));
}

function saveFeedback(feedbackData) {
    let feedbacks = JSON.parse(localStorage.getItem('salonFeedbacks') || '[]');
    feedbackData.id = Date.now();
    feedbackData.timestamp = new Date().toISOString();
    feedbacks.push(feedbackData);
    localStorage.setItem('salonFeedbacks', JSON.stringify(feedbacks));
}

// UI Functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('is-invalid');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.invalid-feedback');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
        
        // Focus on the field
        field.focus();
    }
}

function addReviewToPage(reviewData) {
    const reviewsContainer = document.querySelector('.reviews .row');
    const newReview = document.createElement('div');
    newReview.className = 'col-md-4';
    newReview.innerHTML = `
        <div class="review-card card h-100">
            <div class="card-body">
                <div class="rating mb-2">
                    ${generateStars(reviewData.rating)}
                </div>
                <p class="card-text">"${reviewData.review}"</p>
                <footer class="blockquote-footer">
                    <small>${reviewData.name}</small>
                </footer>
            </div>
        </div>
    `;
    
    // Add to the beginning of reviews
    if (reviewsContainer.firstChild) {
        reviewsContainer.insertBefore(newReview, reviewsContainer.firstChild);
    } else {
        reviewsContainer.appendChild(newReview);
    }
    
    // Animate the new review
    newReview.style.opacity = '0';
    newReview.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newReview.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        newReview.style.opacity = '1';
        newReview.style.transform = 'translateY(0)';
    }, 100);
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas fa-star ${i <= rating ? 'text-warning' : 'text-muted'}"></i>`;
    }
    return stars;
}

function createImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="closeImageModal(this)"></div>
        <div class="modal-content">
            <img src="${src}" alt="${alt}" class="img-fluid">
            <button class="modal-close" onclick="closeImageModal(this)">&times;</button>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const backdrop = modal.querySelector('.modal-backdrop');
    backdrop.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        z-index: 1;
    `;
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
    `;
    
    modal.classList.add('show');
    return modal;
}

function closeImageModal(element) {
    const modal = element.closest('.image-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// Service Booking Helper
function bookService(serviceName) {
    // Scroll to booking form
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    
    // Pre-select the service
    setTimeout(() => {
        const serviceSelect = document.getElementById('service');
        if (serviceSelect) {
            serviceSelect.value = serviceName;
            serviceSelect.focus();
        }
    }, 500);
}

// Analytics/Tracking Functions
function trackPageView() {
    // In a real implementation, this would send data to Google Analytics or similar
    console.log('Page view tracked - Salon Website');
    
    // Store page view in localStorage for demo purposes
    const pageViews = JSON.parse(localStorage.getItem('salonPageViews') || '[]');
    pageViews.push({
        timestamp: new Date().toISOString(),
        page: 'home',
        userAgent: navigator.userAgent
    });
    localStorage.setItem('salonPageViews', JSON.stringify(pageViews));
}

function trackBooking(bookingData) {
    console.log('Booking tracked:', bookingData);
    
    // Store booking event
    const events = JSON.parse(localStorage.getItem('salonEvents') || '[]');
    events.push({
        type: 'booking',
        timestamp: new Date().toISOString(),
        data: bookingData
    });
    localStorage.setItem('salonEvents', JSON.stringify(events));
}

function trackFeedback(feedbackData) {
    console.log('Feedback tracked:', feedbackData);
    
    // Store feedback event
    const events = JSON.parse(localStorage.getItem('salonEvents') || '[]');
    events.push({
        type: 'feedback',
        timestamp: new Date().toISOString(),
        data: feedbackData
    });
    localStorage.setItem('salonEvents', JSON.stringify(events));
}

function trackCallAttempt() {
    console.log('Call attempt tracked');
    
    // Store call event
    const events = JSON.parse(localStorage.getItem('salonEvents') || '[]');
    events.push({
        type: 'call_attempt',
        timestamp: new Date().toISOString(),
        source: 'floating_button'
    });
    localStorage.setItem('salonEvents', JSON.stringify(events));
}

// Email Simulation (in real app, this would be handled by backend)
function sendBookingConfirmation(bookingData) {
    console.log('Booking confirmation email sent to:', bookingData.email);
    
    // Store email log
    const emails = JSON.parse(localStorage.getItem('salonEmails') || '[]');
    emails.push({
        type: 'booking_confirmation',
        to: bookingData.email,
        timestamp: new Date().toISOString(),
        data: bookingData
    });
    localStorage.setItem('salonEmails', JSON.stringify(emails));
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Initialize tooltips and popovers if using Bootstrap
function initializeBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// Performance monitoring
window.addEventListener('load', function() {
    // Log page load time
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log('Page load time:', loadTime + 'ms');
    
    // Store performance data
    const performanceData = {
        loadTime: loadTime,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    };
    localStorage.setItem('salonPerformance', JSON.stringify(performanceData));
});
