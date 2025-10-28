const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.setAttribute('aria-expanded', String(!expanded));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-expanded', 'false');
    });
  });
}

const form = document.querySelector('.contact__form');
const feedback = document.querySelector('.form-feedback');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!feedback) {
      form.submit();
      return;
    }

    feedback.textContent = 'Invio in corso…';

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      feedback.textContent = "Grazie! Ti risponderò al più presto.";
      form.reset();
    } catch (error) {
      feedback.textContent =
        'Non sono riuscito a inviare il messaggio automaticamente. Puoi scrivermi a mail@websamsonov.it.';
    }
  });
}
