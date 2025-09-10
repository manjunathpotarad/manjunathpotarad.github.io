// Portfolio App JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle functionality
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('.theme-icon');

  // Get preferred theme from localStorage or system settings
  const storedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');

  // Set initial theme
  document.documentElement.setAttribute('data-color-scheme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener('click', function(e) {
    e.preventDefault();
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon(currentTheme);

    // Update navbar background for theme change
    updateNavbarBackground();
  });

  function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function updateNavbarBackground() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    if (currentTheme === 'dark') {
      navbar.style.background = window.scrollY > 50 ? 'rgba(22, 33, 62, 0.9)' : 'rgba(22, 33, 62, 0.8)';
    } else {
      navbar.style.background = window.scrollY > 50 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 232, 240, 0.8)';
    }
  }

  // Mobile navigation toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.preventDefault();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // Smooth scrolling for navigation links - improved implementation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      const targetId = this.getAttribute('href');
      if (!targetId) return; // Guard against null or empty href

      const target = document.querySelector(targetId);
      if (!target) return; // Guard against invalid selector

      // Scroll to 0 for #home, otherwise offset for the navbar
      const offsetTop = targetId === '#home'
        ? 0
        : target.offsetTop - 80;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });

      // Update active nav link
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

  // Navbar background change on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function() {
    updateNavbarBackground();
  });
  // Ensure correct background on initial load
  updateNavbarBackground();

  // Intersection Observer for fade-in animations and active nav highlighting
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
  };

  const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Update active navigation link
        const id = entry.target.getAttribute('id');
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
  });

  // Animation observer for cards
  const animationObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe cards for animation
  const elementsToObserve = document.querySelectorAll(
    '.about-card, .service-card, .project-card, .contact-card'
  );
  elementsToObserve.forEach(el => {
    animationObserver.observe(el);
  });

  // Project modal functionality
  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.querySelector('.modal-overlay');

  const projectDetails = {
    'smart-med': {
      title: 'Smart Med - AI Disease Predictor',
      description: ' An innovative AI-powered medical records platform that automates document scanning, stores patient data, and predicts potential diseases based on family tree data and genetic patterns.',
      features: [
        'Automated document scanning and OCR integration',
        'Family tree analysis algorithm for hereditary disease tracking',
        'Machine learning disease prediction',
        'Interactive family tree visualization',
        'Personalized health recommendations',
        'Secure data handling and privacy protection'
      ],
      technologies: ['Python', 'TensorFlow', 'Flask', 'React', 'D3.js', 'MongoDB'],
      highlights: 'This project combines medical record management with AI-driven genealogy research to provide predictive health insights. By analyzing family history patterns, it helps users and healthcare providers make informed decisions about potential risks and preventive care.'
    },
    'ai-agent': {
      title: 'WhatsApp automation bot',
      description: 'A smart WhatsApp AI assistant designed for restaurants and businesses to automate customer queries, reservations, and order management. It streamlines menu inquiries, appointment scheduling, and order tracking, ensuring a smooth customer experience.',
      features: [
        'Customer service through WhatsApp',
        'Instant menu inquiries and responses',
        'Order placement and tracking',
        'Natural language understanding',
        'Task automation and scheduling',
        'Multi-platform integration',
        'Contextual conversation memory',
        'Custom workflow creation'
      ],
      technologies: ['Python', 'Gemini AI API', 'Docker',"n8n", 'WebSocket'],
      highlights: 'This AI agent understands natural language, maintains conversation context, and automates routine tasks. It can learn from user interactions to provide faster, more accurate responses over time, making it a powerful tool for customer engagement and service automation.'
    },
    'voice-assistant': {
      title: 'Personal AI Voice Assistant for PC Tasks',
      description: 'A comprehensive voice-controlled assistant that helps manage daily PC tasks through natural speech commands.',
      features: [
        'Voice command recognition',
        'System task automation',
        'Application control and management',
        'File and folder operations',
        'Calendar and reminder integration'
      ],
      technologies: ['Python', 'Speech Recognition', 'PyAutoGUI', 'Windows API','Pyttsx3', 'TTS Engine'],
      highlights: 'This voice assistant provides hands-free PC control, making computing more accessible and efficient for users who prefer voice interactions over traditional input methods.'
    },
    'freelance': {
      title: 'Freelance Projects Portfolio',
      description: 'A collection of diverse web development, automation, and creative projects delivered for various clients across different industries.',
      features: [
        'Custom website development',
        'E-commerce solutions',
        'Business process automation',
        'Social media content creation',
        'UGC advertisement campaigns'
      ],
      technologies: ['HTML/CSS/JS', 'React', 'Node.js', 'WordPress', 'Ve03', 'Python', 'n8n'],
      highlights: 'These projects showcase versatility in delivering tailored solutions that meet specific client needs, from simple landing pages to complex automation systems that streamline business operations.'
    }
  };

  // Open project modal
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();

      const projectKey = this.getAttribute('data-project');
      const project = projectDetails[projectKey];

      if (project && projectModal && modalBody) {
        modalBody.innerHTML = `
          <h2>${project.title}</h2>
          <p>${project.description}</p>

          <h3>Key Features</h3>
          <ul>
            ${project.features.map(feature => `<li>${feature}</li>`).join('')}
          </ul>

          <h3>Technologies Used</h3>
          <div class="tech-tags">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>

          <h3>Project Highlights</h3>
          <p class="project-highlights">${project.highlights}</p>
        `;

        projectModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close modal functionality
  function closeModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }

  if (modalClose) {
    modalClose.addEventListener('click', function(e) {
      e.preventDefault();
      closeModal();
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      e.preventDefault();
      closeModal();
    });
  }

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Back to Top button functionality
  const backToTopButton = document.getElementById('back-to-top');

  if (backToTopButton) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        backToTopButton.classList.remove('hidden');
      } else {
        backToTopButton.classList.add('hidden');
      }
    });
    // The smooth scroll functionality is already handled by the 'a[href^="#"]' listener
  }

  // Contact form handling - improved implementation
  const contactForm = document.getElementById('contact-form');
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const messageField = document.getElementById('message');
  const submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

  // Ensure form fields are interactive
  [nameField, emailField, messageField].forEach(field => {
    if (field) {
      field.addEventListener('focus', function() {
        this.style.borderColor = 'var(--color-primary)';
      });
      field.addEventListener('blur', function() {
        this.style.borderColor = 'var(--color-border)';
      });
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      e.stopPropagation();

      const name = nameField ? nameField.value.trim() : '';
      const email = emailField ? emailField.value.trim() : '';
      const message = messageField ? messageField.value.trim() : '';

      // Clear previous error states
      [nameField, emailField, messageField].forEach(field => {
        if (field) field.style.borderColor = 'var(--color-border)';
      });

      let hasError = false;

      // Validation
      if (!name) {
        if (nameField) nameField.style.borderColor = '#ff4757';
        showNotification('Please enter your name.', 'error');
        hasError = true;
      } else if (!email) {
        if (emailField) emailField.style.borderColor = '#ff4757';
        showNotification('Please enter your email address.', 'error');
        hasError = true;
      } else if (!isValidEmail(email)) {
        if (emailField) emailField.style.borderColor = '#ff4757';
        showNotification('Please enter a valid email address.', 'error');
        hasError = true;
      } else if (!message) {
        if (messageField) messageField.style.borderColor = '#ff4757';
        showNotification('Please enter your message.', 'error');
        hasError = true;
      }

      if (!hasError) {
        // Disable button to prevent multiple submissions
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Sending...';
        }

        // --- PASTE YOUR API GATEWAY INVOKE URL HERE ---
        const apiUrl = 'https://uss0683ded.execute-api.us-east-1.amazonaws.com/default/PortfolioContactFormFunction';

        fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, message }),
        })
        .then(response => response.json().then(data => ({ ok: response.ok, data })))
        .then(({ ok, data }) => {
          if (ok) {
            showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
            contactForm.reset();
          } else {
            throw new Error(data.message || 'Something went wrong');
          }
        })
        .catch(error => {
          console.error('Error:', error);
          showNotification(`Failed to send message. Please try again.`, 'error');
        })
        .finally(() => {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
          }
        });
      }
    });
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 3000;
      transform: translateX(400px);
      transition: transform 0.3s ease;
      max-width: 300px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-family: var(--font-family-base);
    `;

    if (type === 'success') {
      notification.style.background = 'linear-gradient(135deg, #50C878, #4A90E2)';
    } else {
      notification.style.background = 'linear-gradient(135deg, #FF6B6B, #FF8E53)';
    }

    notification.textContent = message;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 4 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 300);
    }, 4000);
  }

  // Add some interactive hover effects
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // NOTE: Removed the typing effect for .hero-tagline to keep the hero static

  // NOTE: Removed the parallax effect on .shape elements to match the reference and stop MP logo animation

  // Initialize all animations and effects
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
});