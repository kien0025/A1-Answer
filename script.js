// Typewriter effect for hero text
const words = ['Call', 'Client', 'Meeting', 'Lead', 'Opportunity', 'Customer', 'Appointment'];
let currentWordIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let bubbleShown = false;
let fadeOutTimeout = null;
const typewriterElement = document.getElementById('typewriter-text');

// Function to update chat bubble based on current word
function showChatBubble() {
    // Clear any pending fade out
    if (fadeOutTimeout) {
        clearTimeout(fadeOutTimeout);
        fadeOutTimeout = null;
    }
    
    const bubbles = document.querySelectorAll('.chat-bubble');
    const currentWord = words[currentWordIndex];
    
    // Show new bubble after a delay to match the first bubble's behavior
    setTimeout(() => {
        bubbles.forEach(bubble => {
            if (bubble.dataset.word === currentWord) {
                bubble.classList.add('active');
            }
        });
    }, 300); // Delay to allow smooth transition between bubbles
    
    bubbleShown = true;
}

function hideChatBubbles() {
    const bubbles = document.querySelectorAll('.chat-bubble');
    bubbles.forEach(bubble => {
        bubble.classList.remove('active');
    });
    bubbleShown = false;
}

function typeWriter() {
    const currentWord = words[currentWordIndex];
    
    if (isDeleting) {
        // Remove characters
        typewriterElement.innerHTML = currentWord.substring(0, currentCharIndex - 1) + '<span class="cursor">|</span>';
        currentCharIndex--;
        
        // Hide bubble when we start deleting (only trigger once at the start)
        if (bubbleShown && currentCharIndex === currentWord.length - 1) {
            hideChatBubbles(); // Hide immediately when deletion starts
            bubbleShown = false;
        }
        
        if (currentCharIndex === 0) {
            isDeleting = false;
            currentWordIndex = (currentWordIndex + 1) % words.length;
            setTimeout(typeWriter, 500); // Pause before typing next word
            return;
        }
    } else {
        // Add characters
        typewriterElement.innerHTML = currentWord.substring(0, currentCharIndex + 1) + '<span class="cursor">|</span>';
        currentCharIndex++;
        
        // Show bubble when we've typed enough of the word (last 3 letters or when word is complete for short words)
        const charsFromEnd = currentWord.length - currentCharIndex;
        if (!bubbleShown && (charsFromEnd <= 2 || currentCharIndex === currentWord.length)) {
            showChatBubble();
        }
        
        if (currentCharIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeWriter, 2000); // Pause before deleting
            return;
        }
    }
    
    // Typing speed
    const speed = isDeleting ? 100 : 150;
    setTimeout(typeWriter, speed);
}

// Start the typewriter effect when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize with first word and cursor
    typewriterElement.innerHTML = 'Call<span class="cursor">|</span>';
    setTimeout(typeWriter, 1000); // Start after 1 second delay
});

// Testimonial rotation functionality
const testimonials = [
    {
        quote: "Switching to A1 Answering was the best decision for our law firm. We've reclaimed 15+ hours per week and haven't missed a single client opportunity since.",
        author: "- Sarah Chen, Managing Partner at Chen & Associates"
    },
    {
        quote: "The professionalism and reliability of A1 Answering has transformed how we handle client communications. Our satisfaction scores have increased by 40%.",
        author: "- Michael Rodriguez, CEO at TechStart Solutions"
    },
    {
        quote: "Having a dedicated team that knows our business inside and out has been game-changing. They're not just answering calls - they're representing our brand perfectly.",
        author: "- Jennifer Walsh, Operations Director at MedCare Plus"
    },
    {
        quote: "We were drowning in administrative tasks. A1 Answering gave us back our time to focus on what matters most - growing our business.",
        author: "- David Kim, Founder of Creative Design Studio"
    },
    {
        quote: "The cost savings alone made this worthwhile, but the improved customer experience has been the real win. Our clients love the professional service.",
        author: "- Amanda Foster, Practice Manager at Wellness Center"
    },
    {
        quote: "24/7 coverage means we never miss an opportunity. Our after-hours leads have increased by 60% since partnering with A1 Answering.",
        author: "- Robert Johnson, Sales Director at HomeRealty Group"
    },
    {
        quote: "The seamless integration with our existing systems and the detailed message summaries have streamlined our entire workflow.",
        author: "- Lisa Martinez, Office Manager at Legal Partners LLC"
    },
    {
        quote: "From appointment scheduling to lead qualification, they handle it all with the same care we would. It's like having our own extended team.",
        author: "- Thomas Anderson, Director at Financial Advisory Services"
    },
    {
        quote: "The training they provide to their agents about our specific industry and processes shows their commitment to quality service.",
        author: "- Rachel Green, Operations Manager at Pet Care Clinic"
    },
    {
        quote: "We've eliminated missed calls completely and our client intake process is now smoother than ever before.",
        author: "- Steven Park, Managing Partner at Architecture Firm Plus"
    }
];

let currentTestimonialIndex = 0;

function rotateTestimonial() {
    const quoteElement = document.getElementById('testimonial-quote');
    const authorElement = document.getElementById('testimonial-author');
    const containerElement = document.querySelector('.testimonial-container');
    const dots = document.querySelectorAll('.dot');
    
    if (quoteElement && authorElement && containerElement) {
        // Fade out
        containerElement.style.opacity = '0';
        
        setTimeout(() => {
            // Update testimonial content
            quoteElement.textContent = `"${testimonials[currentTestimonialIndex].quote}"`;
            authorElement.textContent = testimonials[currentTestimonialIndex].author;
            
            // Update active dot with smooth transition
            dots.forEach((dot, index) => {
                if (index === currentTestimonialIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
            
            // Fade in
            containerElement.style.opacity = '1';
        }, 400);
        
        // Move to next testimonial
        currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    }
}

// Add click handlers for testimonial dots
document.addEventListener('DOMContentLoaded', function() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonialIndex = index;
            rotateTestimonial();
        });
    });
    
    // Start testimonial rotation
    setInterval(rotateTestimonial, 6000); // Change every 6 seconds for smoother experience
});


// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
});

// Price Modal Functionality
function showPriceModal() {
    const modal = document.getElementById('priceModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent body scroll
    }
}

function hidePriceModal() {
    const modal = document.getElementById('priceModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore body scroll
    }
}

// Setup modal event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('priceModal');
    if (modal) {
        // Close button
        const closeBtn = modal.querySelector('.price-modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', hidePriceModal);
        }
        
        // Click outside modal to close
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hidePriceModal();
            }
        });
        
        // Select plan buttons
        const selectButtons = modal.querySelectorAll('.modal-select-button');
        selectButtons.forEach(button => {
            button.addEventListener('click', function() {
                const plan = this.getAttribute('data-plan');
                
                // Get email from homepage first, then any other form
                const homepageEmailInput = document.getElementById('homepage-email');
                const generalEmailInput = document.querySelector('input[type="email"]');
                let redirectUrl = `get-started.html?plan=${plan}`;
                
                let emailValue = '';
                if (homepageEmailInput && homepageEmailInput.value) {
                    emailValue = homepageEmailInput.value;
                } else if (generalEmailInput && generalEmailInput.value) {
                    emailValue = generalEmailInput.value;
                }
                
                if (emailValue) {
                    redirectUrl += `&email=${encodeURIComponent(emailValue)}`;
                }
                
                // Redirect to get-started page with selected plan
                window.location.href = redirectUrl;
            });
        });
        
        // Escape key to close modal
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                hidePriceModal();
            }
        });
    }
    
});

// Handle homepage email capture get started button
function handleHomepageGetStarted() {
    const emailInput = document.getElementById('homepage-email');
    const emailValue = emailInput.value.trim();
    
    if (!emailValue || !emailInput.checkValidity()) {
        // Show browser's native validation message for empty or invalid email
        emailInput.reportValidity();
        return;
    }
    
    // If valid email is provided, show the price modal
    showPriceModal();
}

// Handle contact page email capture get started button
function handleContactGetStarted() {
    const emailInput = document.getElementById('contact-email');
    const emailValue = emailInput.value.trim();
    
    if (!emailValue || !emailInput.checkValidity()) {
        // Show browser's native validation message for empty or invalid email
        emailInput.reportValidity();
        return;
    }
    
    // If valid email is provided, show the price modal
    showPriceModal();
}

