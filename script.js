// NEXORA demo website interactions

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Open and close the mobile navigation menu.
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the mobile menu after selecting a navigation link.
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll('main section[id]');
const pageLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      pageLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach((section) => sectionObserver.observe(section));

// Keep the footer year up to date.
document.getElementById('year').textContent = new Date().getFullYear();

// Demo contact form: validate the fields and show a confirmation on the page.
// This does not send or store messages. A backend or form service is needed for that.
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.classList.remove('error');

  if (!contactForm.checkValidity()) {
    formMessage.textContent = 'Please enter a valid name, email address and message (at least 10 characters).';
    formMessage.classList.add('error');
    contactForm.reportValidity();
    return;
  }

  const visitorName = document.getElementById('name').value.trim();
  formMessage.textContent = `Thanks, ${visitorName}! Your demo message is ready. No email was sent.`;
  contactForm.reset();
});
