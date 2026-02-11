// ========================================
// MOBILE MENU TOGGLE
// ========================================

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ========================================
// SERVICE DETAILS TOGGLE
// ========================================

const serviceToggles = document.querySelectorAll('.service-toggle');

serviceToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const serviceId = toggle.getAttribute('data-service');
        const detailsElement = document.getElementById(serviceId);
        
        if (detailsElement) {
            detailsElement.classList.toggle('active');
            toggle.textContent = detailsElement.classList.contains('active') 
                ? 'Hide Details' 
                : 'See Details';
        }
    });
});

// ========================================
// CONTACT FORM HANDLING
// ========================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        const terms = document.getElementById('terms').checked;

        const formMessage = document.getElementById('formMessage');

        // Validation
        if (!name || !email || !phone || !message || !terms) {
            showMessage('Please fill in all fields and agree to the terms.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Success message
        showMessage('Thank you for your message! We will get back to you within 24 hours.', 'success');

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

function showMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// ========================================
// CASE FILTER
// ========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const caseCards = document.querySelectorAll('.case-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(button => button.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Filter case cards
        caseCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// Set first filter button as active by default
if (filterButtons.length > 0) {
    filterButtons[0].classList.add('active');
}

// ========================================
// CASE MODAL
// ========================================

const modal = document.getElementById('caseModal');
const closeBtn = document.querySelector('.close');

// Case data
const casesData = [
    {
        title: 'E-Commerce Growth Campaign',
        challenge: 'A growing e-commerce business was struggling to reach their target audience and convert visitors into customers. Their organic traffic was stagnant and ad campaigns weren\'t optimized.',
        solution: 'We developed a comprehensive digital marketing strategy including SEO optimization, targeted PPC campaigns, and social media management. We refined their audience targeting and implemented conversion rate optimization techniques.',
        results: ['300% increase in online sales', 'Organic traffic grew by 250%', 'Ad spend ROI improved by 400%', 'Customer acquisition cost reduced by 45%']
    },
    {
        title: 'Brand Relaunch Strategy',
        challenge: 'An established company wanted to modernize their brand image to appeal to a younger demographic while maintaining credibility with existing customers.',
        solution: 'We conducted market research, redesigned their visual identity including logo and color palette, and created comprehensive brand guidelines. We also developed new messaging that resonated with both audiences.',
        results: ['New brand perception increased by 85%', 'Social media engagement grew by 320%', 'Brand awareness increased by 150%', 'Customer retention improved by 60%']
    },
    {
        title: 'Website Redesign & Development',
        challenge: 'An outdated website was causing high bounce rates and poor user experience. The site was not mobile-responsive and had slow loading times.',
        solution: 'We completely redesigned and rebuilt their website using modern technologies. We focused on user experience, mobile responsiveness, fast loading times, and conversion optimization.',
        results: ['Page load time reduced from 8s to 2s', 'Mobile traffic increased by 350%', 'Bounce rate decreased by 40%', 'Conversions increased by 280%']
    },
    {
        title: 'Workflow Automation Suite',
        challenge: 'A mid-sized company was spending significant time on manual, repetitive tasks that slowed down operations and increased human error.',
        solution: 'We identified key workflows, implemented automation tools, integrated with their existing systems, and trained their team on the new processes.',
        results: ['Operational costs reduced by 40%', 'Process completion time reduced by 60%', 'Human errors reduced by 95%', 'Employee productivity increased by 200%']
    },
    {
        title: 'Social Media Strategy',
        challenge: 'A brand had minimal social media presence and wasn\'t engaging with their audience effectively across different platforms.',
        solution: 'We developed a comprehensive social media strategy, created content calendars, designed engaging visual content, and implemented community management practices.',
        results: ['Followers increased by 450%', 'Engagement rate grew by 250%', 'Lead generation through social increased by 180%', 'Community growth rate: 45% monthly']
    },
    {
        title: 'Mobile App Development',
        challenge: 'A service company wanted to reach customers through a mobile app but lacked technical expertise to build and launch one.',
        solution: 'We designed and developed a fully functional mobile app with intuitive interface, backend infrastructure, and integrated payment processing.',
        results: ['50K+ users in first month', 'App rating of 4.8/5 stars', 'Monthly active users reached 35K+', 'Transaction volume of $500K+ first quarter']
    }
];

if (modal && closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function openCaseModal(index) {
    if (modal && casesData[index]) {
        const caseData = casesData[index];
        document.getElementById('modalTitle').textContent = caseData.title;
        document.getElementById('modalChallenge').textContent = caseData.challenge;
        document.getElementById('modalSolution').textContent = caseData.solution;
        
        const resultsContainer = document.getElementById('modalResults');
        resultsContainer.innerHTML = '';
        caseData.results.forEach(result => {
            const li = document.createElement('li');
            li.textContent = result;
            li.style.marginBottom = '8px';
            li.style.marginLeft = '20px';
            li.style.listStyleType = 'disc';
            resultsContainer.appendChild(li);
        });

        modal.classList.add('active');
    }
}

// ========================================
// ACTIVE NAVIGATION LINK
// ========================================

function setActiveNav() {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-menu a');

    menuItems.forEach(item => {
        if (item.pathname === currentLocation || 
            (currentLocation === '/' && item.href.includes('index')) ||
            currentLocation.includes(item.pathname.replace(/\//g, ''))) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Set active nav on page load
setActiveNav();

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return; // Ignore empty anchors

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// ANIMATE ELEMENTS ON SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .feature, .testimonial, .stat, .team-member, .why-card, .faq-item').forEach(el => {
    observer.observe(el);
});

// ========================================
// ADD ANIMATIONS TO CSS
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// INITIALIZATION
// ========================================

console.log('Website initialized successfully!');
