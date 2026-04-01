// script.js

// Select all elements we want to animate on scroll
const animatedElements = document.querySelectorAll('header, section h2, .project-card, section#skills li, footer');

// Define the observer options
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
};

// Create the Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Add the 'show' class to trigger the CSS animation
            entry.target.classList.add('show');
            // Optional: Stop observing once animated so it doesn't repeat on scroll up
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Apply initial hidden state and attach observer
animatedElements.forEach((el, index) => {
    el.classList.add('hidden');
    
    // Add a slight delay based on the element's index to create a staggered "waterfall" loading effect
    // We cap the delay at 400ms so it doesn't take too long for many items
    const delay = Math.min((index % 10) * 100, 400); 
    el.style.transitionDelay = `${delay}ms`;
    
    observer.observe(el);
});