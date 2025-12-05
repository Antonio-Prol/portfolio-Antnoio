// menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList.classList.toggle('open');
});

// simple form validation
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // validar y enviar (fetch o mailto)
  alert('Formulario enviado (simulado).');
});
