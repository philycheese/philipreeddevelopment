(() => {
  function serializeForm(form) {
    const data = new FormData(form);
    return Object.fromEntries(data.entries());
  }

  async function sendEmailViaMailto(data, to) {
    const subject = encodeURIComponent(`New inquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} <${data.email}>`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const status = document.getElementById('form-status');
    status.textContent = 'Sending…';
    const data = serializeForm(form);

    const to = window.__PROFILE_EMAIL__ || (window.PROFILE && window.PROFILE.email);
    if (to) {
      await sendEmailViaMailto(data, to);
      status.textContent = 'Opening your mail app…';
    } else {
      status.textContent = 'Set your contact email in data/profile.json';
      status.style.color = '#f87171';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (form) form.addEventListener('submit', onSubmit);
  });
})();


