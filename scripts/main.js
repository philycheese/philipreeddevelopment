(() => {
  const state = { profile: { name: 'Philip Reed', email: null, skills: [] } };

  async function loadProfile() {
    try {
      const res = await fetch('data/profile.json', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        state.profile = { ...state.profile, ...json };
      }
    } catch (_) {}
    finally { render(); }
  }

  function render() {
    const nameEls = [document.getElementById('name'), document.getElementById('footer-name')];
    nameEls.forEach(el => el && (el.textContent = state.profile.name || 'Philip Reed'));
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const skillsEl = document.getElementById('skills-list');
    if (skillsEl && state.profile.skills && state.profile.skills.length) {
      skillsEl.innerHTML = state.profile.skills.map(s => `<li>${s}</li>`).join('');
    } else if (skillsEl) {
      skillsEl.innerHTML = ['JavaScript','TypeScript','React','Node.js','Python','AWS']
        .map(s => `<li>${s}</li>`).join('');
    }

    const emailEl = document.getElementById('footer-email');
    if (emailEl && state.profile.email) {
      emailEl.href = `mailto:${state.profile.email}`;
      emailEl.textContent = state.profile.email;
    } else if (emailEl) {
      emailEl.remove();
    }
  }

  // Lightweight interactive demos inside project cards
  function initCardDemos() {
    const cards = document.querySelectorAll('.project-card .project-media');
    cards.forEach(el => {
      const demo = el.getAttribute('data-demo');
      if (demo === 'glow') attachGlow(el);
      if (demo === 'tilt') attachTilt(el);
      if (demo === 'noise') attachNoise(el);
    });
  }

  function attachGlow(el) {
    const gradient = document.createElement('div');
    gradient.style.cssText = 'width:100%;height:100%;position:relative;overflow:hidden;background:radial-gradient(120px 80px at 50% 50%, rgba(110,231,255,.35), transparent 60%)';
    el.appendChild(gradient);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      gradient.style.background = `radial-gradient(140px 90px at ${x}% ${y}%, rgba(110,231,255,.4), transparent 60%)`;
    });
  }

  function attachTilt(el) {
    const inner = document.createElement('div');
    inner.style.cssText = 'width:100%;height:100%;transform:perspective(600px)';
    el.appendChild(inner);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      inner.style.transform = `perspective(600px) rotateX(${py * -6}deg) rotateY(${px * 6}deg)`;
    });
    el.addEventListener('pointerleave', () => { inner.style.transform = 'perspective(600px)'; });
  }

  function attachNoise(el) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    el.appendChild(c);
    const resize = () => { c.width = el.clientWidth; c.height = el.clientHeight; }; resize();
    let raf; const draw = () => {
      const id = ctx.createImageData(c.width, c.height);
      for (let i=0; i<id.data.length; i+=4) {
        const v = (Math.random() * 255) | 0;
        id.data[i]=v; id.data[i+1]=v; id.data[i+2]=v; id.data[i+3]=18;
      }
      ctx.putImageData(id, 0, 0); raf = requestAnimationFrame(draw);
    }; draw();
    new ResizeObserver(resize).observe(el);
    el.addEventListener('remove', () => cancelAnimationFrame(raf));
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    initCardDemos();
  });
})();


