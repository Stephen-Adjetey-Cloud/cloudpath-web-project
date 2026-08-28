// CloudPath interactive features: navigation, modal, architecture, FAQ, form validation and animations.
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });
  document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));

  // Learning-path dialog gives immediate feedback without a backend.
  const modal = document.querySelector('#path-modal');
  const modalMessage = document.querySelector('#modal-message');
  const closeModal = () => { modal.hidden = true; };
  document.querySelectorAll('.path-button').forEach(button => button.addEventListener('click', () => {
    const path = button.dataset.path;
    document.querySelector('#modal-title').textContent = `${path} selected`;
    modalMessage.textContent = `Great choice! The ${path} is a focused starting point for building your cloud knowledge.`;
    modal.hidden = false;
    document.querySelector('#modal-continue').focus();
  }));
  // Each visible modal control has its own direct event listener.
  document.querySelector('#modal-close').addEventListener('click', closeModal);
  document.querySelector('#modal-continue').addEventListener('click', closeModal);
  document.querySelector('#modal-path-selected').addEventListener('click', () => {
    closeModal();
    document.querySelector('#paths').scrollIntoView({ behavior: 'smooth' });
  });
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

  // Animate each part of the architecture, one after another.
  const architectureNodes = document.querySelectorAll('.arch-node');
  const architectureArrows = document.querySelectorAll('.arch-arrow');
  const architectureStatus = document.querySelector('#architecture-status');
  let architectureTimer;
  document.querySelector('#show-architecture').addEventListener('click', () => {
    clearTimeout(architectureTimer);
    architectureNodes.forEach(node => node.classList.remove('active'));
    architectureArrows.forEach(arrow => arrow.classList.remove('active'));
    let step = 0;
    const revealStep = () => {
      if (step < architectureNodes.length) {
        architectureNodes[step].classList.add('active');
        if (step > 0) architectureArrows[step - 1].classList.add('active');
        architectureStatus.textContent = `Step ${step + 1}: ${architectureNodes[step].querySelector('strong').textContent} is active.`;
        step += 1; architectureTimer = setTimeout(revealStep, 650);
      } else architectureStatus.textContent = 'Complete: the request has reached the database.';
    };
    revealStep();
  });
  document.querySelector('#reset-architecture').addEventListener('click', () => { clearTimeout(architectureTimer); architectureNodes.forEach(node => node.classList.remove('active')); architectureArrows.forEach(arrow => arrow.classList.remove('active')); architectureStatus.textContent = 'Ready to explore the request journey.'; });

  // FAQ accordion keeps one answer open for a clean reading experience.
  document.querySelectorAll('.faq-question').forEach(question => question.addEventListener('click', () => {
    const item = question.parentElement; const opening = !item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(faq => { faq.classList.remove('open'); faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); });
    if (opening) { item.classList.add('open'); question.setAttribute('aria-expanded', 'true'); }
  }));

  // Validate contact form inputs locally; no data is submitted or stored.
  const form = document.querySelector('#contact-form');
  const successMessage = document.querySelector('#form-success');
  const setError = (field, message) => { field.classList.toggle('invalid', Boolean(message)); field.parentElement.querySelector('.error-message').textContent = message; };
  form.addEventListener('submit', event => {
    event.preventDefault(); successMessage.textContent = '';
    const name = form.elements.name, email = form.elements.email, subject = form.elements.subject, message = form.elements.message;
    let valid = true;
    [[name, name.value.trim() ? '' : 'Please enter your name.'], [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email address.'], [subject, subject.value.trim() ? '' : 'Please enter a subject.'], [message, message.value.trim() ? '' : 'Please enter a message.']].forEach(([field, error]) => { setError(field, error); if (error) valid = false; });
    if (valid) { successMessage.textContent = 'Thank you! Your message has been received.'; form.reset(); }
  });
  form.querySelectorAll('input, textarea').forEach(field => field.addEventListener('input', () => setError(field, '')));

  // Reveal content as it enters the viewport and display the return-to-top button.
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500));
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});
