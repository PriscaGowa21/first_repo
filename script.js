// Mobile nav toggle and basic form handling
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  navToggle && navToggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Simple contact form handling (client-side only)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // basic validation
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        status.textContent = 'Por favor preencha todos os campos.';
        return;
      }
      status.textContent = 'Enviando...';
      // Simulate async send
      setTimeout(()=>{
        status.textContent = 'Mensagem enviada — obrigado! (esta demo não envia emails)';
        form.reset();
      }, 800);
    });
  }
});
