/* ═══════════════════════════════════════════════════════
   STUDENT TRIBE v2 — ENHANCED JAVASCRIPT
═══════════════════════════════════════════════════════ */

/* ── EVENTS DATA ── */
const eventsData = {
  upcoming: [
    { emoji:'💻', type:'type-1', category:'Hackathon',    name:'HackVizag 2025',                     date:'May 28–29, 2025 · Visakhapatnam', tag:'Register by May 20',   btn:'Register Now',    btnClass:'event-btn-red',   upcoming:true  },
    { emoji:'🎤', type:'type-2', category:'Workshop',     name:'Personal Branding for Students',      date:'May 15, 2025 · Google Meet · 6 PM',tag:'Free for Ambassadors', btn:'RSVP Free',       btnClass:'event-btn-red',   upcoming:true  },
    { emoji:'🏢', type:'type-3', category:'Campus Drive', name:'TechCorp Hiring Drive — Hyd',         date:'May 22, 2025 · Hyderabad',        tag:'Ambassadors Priority', btn:'Register',        btnClass:'event-btn-red',   upcoming:true  },
  ],
  recent: [
    { emoji:'🎓', type:'type-1', category:'Summit',   name:'Student Leaders Summit 2025',         date:'Apr 10, 2025 · Hyderabad',   tag:'Completed',     btn:'View Highlights',  btnClass:'event-btn-ghost', upcoming:false },
    { emoji:'⚡', type:'type-2', category:'Webinar',  name:'AI & Careers: What Students Must Know',date:'Apr 5, 2025 · Google Meet',  tag:'250+ Attendees', btn:'Watch Recording', btnClass:'event-btn-ghost', upcoming:false },
    { emoji:'🎯', type:'type-3', category:'Workshop', name:'Resume Building Masterclass',         date:'Mar 28, 2025 · Online',      tag:'Completed',     btn:'View Notes',       btnClass:'event-btn-ghost', upcoming:false },
  ],
};

function renderEvents(type) {
  const grid = document.getElementById('eventsGrid');
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';
  setTimeout(() => {
    grid.innerHTML = eventsData[type].map(e => `
      <div class="event-card ${e.upcoming ? 'event-upcoming' : ''}">
        <div class="event-banner ${e.type}">${e.emoji}</div>
        <div class="event-body">
          <div class="event-type">${e.category}</div>
          <div class="event-name">${e.name}</div>
          <div class="event-date">📅 ${e.date}</div>
          <span class="event-tag">${e.tag}</span>
        </div>
        <div class="event-footer">
          <button class="event-btn ${e.btnClass}"
            onclick="showToast('${e.upcoming ? '🚀 Redirecting to registration...' : '📹 Opening content...'}')"
          >${e.btn} →</button>
        </div>
      </div>`).join('');
    grid.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 180);
}

function switchTab(btn, type) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderEvents(type);
}

/* ── COLLEGES DATA ── */
const collegesData = [
  { rank:1,  name:'CMRIT Hyderabad',             city:'Hyderabad',     count:12, status:'gold'  },
  { rank:2,  name:'JNTU Kakinada',               city:'Kakinada',      count:10, status:'gold'  },
  { rank:3,  name:'Osmania University',           city:'Hyderabad',     count:9,  status:'green' },
  { rank:4,  name:'MVSR Engineering College',    city:'Hyderabad',     count:8,  status:'green' },
  { rank:5,  name:'Andhra University',           city:'Visakhapatnam', count:8,  status:'green' },
  { rank:6,  name:'VIT-AP University',           city:'Amaravati',     count:7,  status:'green' },
  { rank:7,  name:'GITAM University',            city:'Visakhapatnam', count:6,  status:'blue'  },
  { rank:8,  name:'Vasavi College of Engineering',city:'Hyderabad',    count:6,  status:'blue'  },
  { rank:9,  name:'KL University',               city:'Guntur',        count:5,  status:'blue'  },
  { rank:10, name:'BITS Pilani Hyd Campus',      city:'Hyderabad',     count:5,  status:'blue'  },
];

function renderColleges(data) {
  const statusMap = {
    gold:  ['badge-gold',  '⭐ Platinum'],
    green: ['badge-green', '🟢 Active'],
    blue:  ['badge-blue',  '🔵 Growing'],
  };
  document.getElementById('collegesBody').innerHTML = data.map(c => {
    const [cls, label] = statusMap[c.status];
    return `<tr>
      <td><span class="rank-num">#${c.rank}</span></td>
      <td><strong>${c.name}</strong></td>
      <td style="color:var(--muted)">${c.city}</td>
      <td><strong>${c.count}</strong> <span style="color:var(--muted);font-size:12px">ambassadors</span></td>
      <td><span class="badge ${cls}">${label}</span></td>
      <td><button class="btn-red" style="font-size:12px;padding:7px 16px;border-radius:8px" onclick="showToast('📋 Opening ${c.name} profile...')">View →</button></td>
    </tr>`;
  }).join('');
}

function filterColleges(val) {
  const q = val.toLowerCase();
  renderColleges(collegesData.filter(c =>
    c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q)
  ));
}

/* ── MOBILE NAV ── */
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── CUSTOM CURSOR ── */
function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Lerp ring for smooth follow
  function animRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // Hover state
  document.querySelectorAll('a, button, .resource-card, .event-card, .benefit-card, .channel, .role-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

/* ── HERO PARTICLES CANVAS ── */
function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 1.5 + 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.red = Math.random() > 0.7;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.red
        ? `rgba(232,25,44,${this.alpha})`
        : `rgba(255,255,255,${this.alpha * 0.5})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 120 }, () => new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(232,25,44,${0.06 * (1 - dist / 90)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  init();
  loop();
  window.addEventListener('resize', () => { resize(); init(); });
}

/* ── ANIMATED COUNTER ── */
function animateCounter(el, target, suffix = '') {
  const duration = 1800;
  const start = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out quart
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = Math.round(startVal + (target - startVal) * ease);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target._counted) {
        e.target._counted = true;
        const target = parseInt(e.target.dataset.count);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, suffix);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(el => obs.observe(el));
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ── ACTIVE NAV ── */
function initActiveNav() {
  const secs = document.querySelectorAll('section[id]');
  const navEl = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    // scrolled class for nav
    navEl.classList.toggle('scrolled', window.scrollY > 50);

    let current = '';
    secs.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

/* ── TILT EFFECT ON ROLE CARDS ── */
function initTilt() {
  document.querySelectorAll('.role-card, .about-visual').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
}

/* ── SMOOTH SECTION SCROLL HIGHLIGHT ── */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:0; left:0; z-index:9999;
    height:2px; background:linear-gradient(90deg,#E8192C,#ff6b7a);
    width:0%; transition:width 0.1s linear; pointer-events:none;
  `;
  document.body.appendChild(bar);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ── INIT ALL ── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initCounters();
  initReveal();
  initActiveNav();
  initTilt();
  initScrollProgress();
  renderEvents('upcoming');
  renderColleges(collegesData);
});
