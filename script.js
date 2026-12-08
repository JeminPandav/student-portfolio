// =====================================================
//  script.js
//  1. get the data      2. show it on the page
//  3. mobile menu       4. active menu link, year
//  5. admin editor (hidden, password protected)
// =====================================================

function $(id) {
  return document.getElementById(id);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// makes text safe before it is put inside HTML
function esc(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------- 1. Get the data ----------
// data.js gives "siteData". If the owner saved changes in this browser,
// they are used on top of it (only when they have the same version).
let data = clone(siteData);
try {
  const saved = localStorage.getItem('portfolioData');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.dataVersion === siteData.dataVersion) {
      data = Object.assign(data, parsed);
    }
  }
} catch (e) {
  // storage is not available, just use data.js
}

// small round tags like  Java  Spring Boot  React
function chips(text) {
  return '<div class="chips">' + String(text).split(',').map(function (t) { return t.trim(); })
    .filter(Boolean).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
}

// small icons for the social buttons
const icons = {
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7a5.4 5.4 0 0 0-1.5-3.8 5 5 0 0 0-.1-3.7s-1.2-.3-3.9 1.5a13.4 13.4 0 0 0-7 0C6.3 1.9 5.1 2.2 5.1 2.2a5 5 0 0 0-.1 3.7A5.4 5.4 0 0 0 3.5 9.7c0 5.5 3.3 6.7 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  leetcode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
};

// the role under the name types and deletes itself
let typingTimer = null;

function startTyping() {
  clearTimeout(typingTimer);
  const words = (data.roles && data.roles.length) ? data.roles : [data.role];
  const box = $('d-role');
  let w = 0;
  let len = words[0].length;
  let deleting = true;
  let pause = 25;
  box.textContent = words[0];
  if (words.length < 2) return;

  function tick() {
    if (pause > 0) {
      pause--;
      typingTimer = setTimeout(tick, 70);
      return;
    }
    if (deleting) {
      len--;
      if (len <= 0) {
        deleting = false;
        w = (w + 1) % words.length;
        len = 0;
      }
    } else {
      len++;
      if (len >= words[w].length) {
        deleting = true;
        pause = 25;
      }
    }
    box.textContent = words[w].slice(0, len);
    typingTimer = setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
}

// ---------- 2. Show the data on the page ----------
function render() {
  const words = data.name.split(' ');
  $('logo').innerHTML = esc(words[0]) + ' <span>' + esc(words.slice(1).join(' ')) + '</span>';
  $('d-name').textContent = data.name;
  $('d-intro').textContent = data.intro;
  startTyping();

  // round social buttons under the buttons on the home section
  let heroSocial = '';
  if (data.github) heroSocial += '<a class="icon-btn" href="' + esc(data.github) + '" target="_blank" rel="noopener" aria-label="GitHub">' + icons.github + '</a>';
  if (data.linkedin) heroSocial += '<a class="icon-btn" href="' + esc(data.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + icons.linkedin + '</a>';
  if (data.leetcode) heroSocial += '<a class="icon-btn" href="' + esc(data.leetcode) + '" target="_blank" rel="noopener" aria-label="LeetCode">' + icons.leetcode + '</a>';
  heroSocial += '<a class="icon-btn" href="#contact" aria-label="Contact">' + icons.mail + '</a>';
  $('d-herosocial').innerHTML = heroSocial;
  $('d-cta').href = 'mailto:' + data.email;
  $('d-footname').textContent = data.name;
  $('d-footname2').textContent = data.name;
  document.title = data.name + ' | ' + data.role;

  // highlight numbers
  $('d-stats').innerHTML = data.stats.map(function (s) {
    return '<div class="stat reveal"><strong data-count="' + esc(s.value) + '">' + esc(s.value) + '</strong>' +
      '<span>' + esc(s.label) + '</span></div>';
  }).join('');

  // About
  $('d-about').textContent = data.about;
  $('d-aboutinfo').innerHTML = data.aboutInfo.map(function (item) {
    return '<li><strong>' + esc(item.label) + ':</strong> ' + esc(item.value) + '</li>';
  }).join('');

  // Education
  $('d-education').innerHTML = data.education.map(function (e) {
    return '<div class="timeline-item reveal">' +
      '<span class="year">' + esc(e.years) + '</span>' +
      '<h3>' + esc(e.title) + '</h3>' +
      '<p>' + esc(e.place) + '</p>' +
      (e.grade ? '<p class="grade">' + esc(e.grade) + '</p>' : '') + '</div>';
  }).join('');

  // Experience
  $('d-experience').innerHTML = data.experience.map(function (e) {
    const points = e.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    return '<div class="timeline-item reveal">' +
      '<span class="year">' + esc(e.period) + '</span>' +
      '<h3>' + esc(e.title) + '</h3>' +
      '<p>' + esc(e.place) + '</p>' +
      (points ? '<ul>' + points + '</ul>' : '') + '</div>';
  }).join('');

  // Skills
  $('d-skills').innerHTML = data.skills.map(function (s) {
    return '<div class="card reveal"><h3>' + esc(s.title) + '</h3>' + chips(s.items) + '</div>';
  }).join('');

  // Projects
  $('d-projects').innerHTML = data.projects.map(function (p, i) {
    const points = p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    let links = '';
    if (p.link) links += '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">GitHub</a>';
    if (p.live) links += '<a href="' + esc(p.live) + '" target="_blank" rel="noopener">Live demo</a>';
    return '<div class="card reveal">' +
      '<span class="proj-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p>' + esc(p.description) + '</p>' +
      (points ? '<ul>' + points + '</ul>' : '') +
      chips(p.tech) +
      (links ? '<div class="card-links">' + links + '</div>' : '') +
      '</div>';
  }).join('');

  // Certificates and achievements
  $('d-achievements').innerHTML = data.achievements.map(function (a) {
    const meta = [a.issuer].filter(Boolean).join('');
    return '<div class="card cert-card reveal">' +
      (a.date ? '<span class="cert-date">' + esc(a.date) + '</span>' : '') +
      '<h3>' + esc(a.title) + '</h3>' +
      (meta ? '<p class="cert-issuer">' + esc(meta) + '</p>' : '') +
      (a.description ? '<p>' + esc(a.description) + '</p>' : '') +
      (a.link ? '<a href="' + esc(a.link) + '" target="_blank" rel="noopener">View</a>' : '') +
      '</div>';
  }).join('');

  // Contact
  $('d-contact').innerHTML =
    '<div class="card contact-card reveal"><span class="label">Email</span>' +
    '<a href="mailto:' + esc(data.email) + '">' + esc(data.email) + '</a>' +
    '<a class="small" href="https://mail.google.com/mail/?view=cm&to=' + esc(data.email) + '" target="_blank" rel="noopener">Open in Gmail</a></div>' +
    '<div class="card contact-card reveal"><span class="label">Phone</span>' +
    '<a href="tel:' + esc(data.phone.replace(/\s/g, '')) + '">' + esc(data.phone) + '</a></div>' +
    '<div class="card contact-card reveal"><span class="label">Location</span><p>' + esc(data.location) + '</p></div>';

  let social = '';
  if (data.linkedin) social += '<a href="' + esc(data.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>';
  if (data.github) social += '<a href="' + esc(data.github) + '" target="_blank" rel="noopener">GitHub</a>';
  if (data.leetcode) social += '<a href="' + esc(data.leetcode) + '" target="_blank" rel="noopener">LeetCode</a>';
  $('d-social').innerHTML = social;
  $('d-footlinks').innerHTML = social;

  setupReveal();
}

// ---------- scroll animation (items fade in when they come on screen) ----------
let revealObserver = null;

function countUp(el) {
  const m = String(el.dataset.count).match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const target = parseFloat(m[1]);
  const decimals = (m[1].split('.')[1] || '').length;
  const suffix = m[2];
  let start = null;
  function step(time) {
    if (!start) start = time;
    const p = Math.min((time - start) / 1200, 1);
    el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        revealObserver.unobserve(el);
        el.classList.add('visible');
        const num = el.querySelector('[data-count]');
        if (num) countUp(num);
      });
    }, { threshold: 0.12 });
  }
  items.forEach(function (el) {
    const index = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--d', Math.min(index, 6) * 80 + 'ms');
    revealObserver.observe(el);
  });
}

render();

// ---------- 3. Mobile menu ----------
const menuBtn = $('menu-btn');
const navLinks = $('nav-links');

menuBtn.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

// close the menu after clicking a link (mobile)
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});

// ---------- 4. Active menu link and current year ----------
const sections = document.querySelectorAll('main section[id]');
const links = navLinks.querySelectorAll('a');

window.addEventListener('scroll', function () {
  let current = 'home';
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });
  links.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

$('year').textContent = new Date().getFullYear();

// thin progress line at the top of the page
window.addEventListener('scroll', function () {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  $('bar').style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
});

// dark / light theme button
$('theme-btn').addEventListener('click', function () {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) { }
});

// light that follows the mouse inside a card
document.addEventListener('mousemove', function (e) {
  const card = e.target.closest ? e.target.closest('.card') : null;
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--mx', (e.clientX - box.left) + 'px');
  card.style.setProperty('--my', (e.clientY - box.top) + 'px');
});

// ---------- 5. Admin editor ----------
// The password is not written here. data.js keeps only its hash (adminHash).
async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash)).map(function (b) {
    return b.toString(16).padStart(2, '0');
  }).join('');
}

let draft = null;          // copy of the data that is being edited
let activeTab = 'profile';
let pendingPass = '';
let pendingConfirm = '';

// What boxes every list item has. type "lines" = one item per line, "textarea" = big box.
const specs = {
  stats: {
    single: 'highlight', nameKey: 'label',
    blank: function () { return { value: '', label: '' }; },
    fields: [
      { k: 'value', l: 'Number or value', ph: '600+', w: 'half' },
      { k: 'label', l: 'Label', ph: 'LeetCode problems solved', w: 'half' }
    ]
  },
  aboutInfo: {
    single: 'detail', nameKey: 'label',
    blank: function () { return { label: '', value: '' }; },
    fields: [
      { k: 'label', l: 'Label', ph: 'Location', w: 'half' },
      { k: 'value', l: 'Value', ph: 'Surat, Gujarat, India', w: 'half' }
    ]
  },
  education: {
    single: 'education', nameKey: 'title',
    blank: function () { return { years: '', title: '', place: '', grade: '' }; },
    fields: [
      { k: 'title', l: 'Course / degree', ph: 'B.Sc. in Information Technology' },
      { k: 'place', l: 'College / university' },
      { k: 'years', l: 'Years', ph: '2023 - 2026', w: 'half' },
      { k: 'grade', l: 'Grade or CGPA (optional)', ph: 'CGPA: 7.78 / 10', w: 'half' }
    ]
  },
  experience: {
    single: 'experience', nameKey: 'title',
    blank: function () { return { period: '', title: '', place: '', points: [] }; },
    fields: [
      { k: 'title', l: 'Job title', ph: 'Java Full Stack Developer Intern' },
      { k: 'place', l: 'Company', w: 'half' },
      { k: 'period', l: 'Period', ph: 'November 2025 - April 2026', w: 'half' },
      { k: 'points', l: 'What you did (one point per line)', type: 'lines', rows: 4 }
    ]
  },
  skills: {
    single: 'skill group', nameKey: 'title',
    blank: function () { return { title: '', items: '' }; },
    fields: [
      { k: 'title', l: 'Group name', ph: 'Backend' },
      { k: 'items', l: 'Skills (separate with commas)', type: 'textarea', rows: 2, ph: 'Spring Boot, REST APIs, Hibernate' }
    ]
  },
  projects: {
    single: 'project', nameKey: 'title',
    blank: function () { return { title: '', description: '', points: [], tech: '', link: '', live: '' }; },
    fields: [
      { k: 'title', l: 'Project name' },
      { k: 'description', l: 'Short description', type: 'textarea', rows: 3 },
      { k: 'points', l: 'Key points (one per line)', type: 'lines', rows: 3 },
      { k: 'tech', l: 'Technologies (separate with commas)', ph: 'Java, Spring Boot, React' },
      { k: 'link', l: 'GitHub link', ph: 'https://github.com/...', w: 'half' },
      { k: 'live', l: 'Live demo link (optional)', ph: 'https://...', w: 'half' }
    ]
  },
  achievements: {
    single: 'certificate', nameKey: 'title',
    blank: function () { return { title: '', issuer: '', date: '', description: '', link: '' }; },
    fields: [
      { k: 'title', l: 'Certificate / achievement name' },
      { k: 'issuer', l: 'Issued by', ph: 'Coursera, LeetCode...', w: 'half' },
      { k: 'date', l: 'Date', ph: 'March 2026', w: 'half' },
      { k: 'description', l: 'Details', type: 'textarea', rows: 2 },
      { k: 'link', l: 'Certificate link (optional)', ph: 'https://...' }
    ]
  }
};

const flatFields = {
  profile: [
    { k: 'name', l: 'Name', w: 'half' },
    { k: 'role', l: 'Main role', w: 'half' },
    { k: 'roles', l: 'Words that type under the name (one per line)', type: 'lines', rows: 4 },
    { k: 'intro', l: 'Home description', type: 'textarea', rows: 3 }
  ],
  about: [
    { k: 'about', l: 'About Me text', type: 'textarea', rows: 5 }
  ],
  contact: [
    { k: 'email', l: 'Email', w: 'half' },
    { k: 'phone', l: 'Phone', w: 'half' },
    { k: 'location', l: 'Location' },
    { k: 'linkedin', l: 'LinkedIn link' },
    { k: 'github', l: 'GitHub link' },
    { k: 'leetcode', l: 'LeetCode link' }
  ]
};

const tabs = [
  { id: 'profile', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
  { id: 'password', label: 'Password' }
];

function toLines(text) {
  return text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
}

// one label + box
function fieldHtml(f, value, attrs) {
  const text = f.type === 'lines' ? (value || []).join('\n') : (value == null ? '' : value);
  const common = attrs + ' data-k="' + f.k + '"' + (f.type === 'lines' ? ' data-type="lines"' : '') +
    (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '');
  const box = (f.type === 'textarea' || f.type === 'lines')
    ? '<textarea rows="' + (f.rows || 3) + '" ' + common + '>' + esc(text) + '</textarea>'
    : '<input type="text" ' + common + ' value="' + esc(text) + '">';
  return '<label class="fld' + (f.w === 'half' ? ' half' : '') + '"><span>' + esc(f.l) + '</span>' + box + '</label>';
}

function flatHtml(tab) {
  return '<div class="fields">' + flatFields[tab].map(function (f) {
    return fieldHtml(f, draft[f.k], 'data-flat="1"');
  }).join('') + '</div>';
}

// a list of item cards with move / delete buttons and an add button
function listHtml(key) {
  const spec = specs[key];
  const items = draft[key];
  let html = '<div class="list">';
  items.forEach(function (item, i) {
    html += '<div class="item" data-list="' + key + '" data-i="' + i + '">' +
      '<div class="item-head"><span class="item-num">' + (i + 1) + '</span>' +
      '<span class="item-title">' + esc(item[spec.nameKey] || ('New ' + spec.single)) + '</span>' +
      '<div class="item-tools">' +
      '<button type="button" data-act="up" title="Move up"' + (i === 0 ? ' disabled' : '') + '>&uarr;</button>' +
      '<button type="button" data-act="down" title="Move down"' + (i === items.length - 1 ? ' disabled' : '') + '>&darr;</button>' +
      '<button type="button" data-act="del" class="danger">Delete</button></div></div>' +
      '<div class="fields">' + spec.fields.map(function (f) { return fieldHtml(f, item[f.k], ''); }).join('') + '</div></div>';
  });
  html += '</div><button type="button" class="add-btn" data-act="add" data-list="' + key + '">+ Add ' + esc(spec.single) + '</button>';
  return html;
}

function tabHead(title, text) {
  return '<div class="tab-head"><h4>' + title + '</h4><p>' + text + '</p></div>';
}

function tabHtml() {
  switch (activeTab) {
    case 'profile':
      return tabHead('Home page', 'Name, role and the short description at the top of the website.') + flatHtml('profile') +
        tabHead('Highlight numbers', 'The boxes with numbers below the home section.') + listHtml('stats');
    case 'about':
      return tabHead('About Me', 'A short text about you.') + flatHtml('about') +
        tabHead('Quick details', 'Small lines shown under the text.') + listHtml('aboutInfo');
    case 'education':
      return tabHead('Education', 'Add every college or school you want to show. Use the arrows to change the order.') + listHtml('education');
    case 'experience':
      return tabHead('Experience', 'Internships and jobs.') + listHtml('experience');
    case 'skills':
      return tabHead('Technical skills', 'Make groups and write the skills separated with commas.') + listHtml('skills');
    case 'projects':
      return tabHead('Projects', 'Every project gets its own card on the website.') + listHtml('projects');
    case 'achievements':
      return tabHead('Certificates and achievements', 'Name, who gave it, date and a short detail. Empty boxes are not shown.') + listHtml('achievements');
    case 'contact':
      return tabHead('Contact details', 'These are used in the Contact section and the footer.') + flatHtml('contact');
    default:
      return tabHead('Admin password', 'Leave both boxes empty to keep the old password. Use at least 6 characters and do not use a password you use somewhere else.') +
        '<div class="fields">' +
        '<label class="fld half"><span>New password</span><input type="password" id="pw-new" autocomplete="new-password" value="' + esc(pendingPass) + '"></label>' +
        '<label class="fld half"><span>Repeat new password</span><input type="password" id="pw-confirm" autocomplete="new-password" value="' + esc(pendingConfirm) + '"></label>' +
        '</div>';
  }
}

function buildTabs() {
  $('admin-tabs').innerHTML = tabs.map(function (t) {
    return '<button type="button" data-tab="' + t.id + '" class="' + (t.id === activeTab ? 'active' : '') + '">' + t.label + '</button>';
  }).join('');
}

function renderTab(animate) {
  const body = $('admin-body');
  body.innerHTML = tabHtml();
  if (animate) {
    body.classList.remove('swap');
    void body.offsetWidth;          // restart the animation
    body.classList.add('swap');
    body.scrollTop = 0;
  }
}

function showMsg(text, isError) {
  const msg = $('admin-msg');
  msg.textContent = text;
  msg.classList.toggle('error', !!isError);
}

function openAdmin() {
  $('admin').classList.add('show');
  $('admin-login').hidden = false;
  $('admin-panel').hidden = true;
  $('admin-pass').value = '';
  $('admin-error').textContent = '';
  $('admin-pass').focus();
}

function closeAdmin() {
  $('admin').classList.remove('show');
  if (location.hash === '#admin') {
    history.replaceState(null, '', location.pathname + location.search);   // remove #admin from the address
  }
}

async function login() {
  if (!window.crypto || !crypto.subtle) {
    $('admin-error').textContent = 'Open the website with https or Live Server to log in.';
    return;
  }
  const entered = await sha256($('admin-pass').value);
  // accept the hash from data.js or the one saved in this browser
  if (entered === siteData.adminHash || entered === data.adminHash) {
    draft = clone(data);
    activeTab = 'profile';
    pendingPass = '';
    pendingConfirm = '';
    $('admin-login').hidden = true;
    $('admin-panel').hidden = false;
    buildTabs();
    renderTab(true);
    showMsg('');
  } else {
    $('admin-error').textContent = 'Wrong password.';
  }
}

// Save everything: update the data, keep it in this browser and refresh the page
async function saveAll() {
  ['name', 'role', 'intro', 'about', 'email', 'phone', 'location', 'linkedin', 'github', 'leetcode'].forEach(function (k) {
    draft[k] = String(draft[k] || '').trim();
  });

  if (pendingPass || pendingConfirm) {
    if (pendingPass.length < 6) {
      showMsg('The new password needs at least 6 characters.', true);
      return false;
    }
    if (pendingPass !== pendingConfirm) {
      showMsg('The two passwords are not the same.', true);
      return false;
    }
    draft.adminHash = await sha256(pendingPass);
    pendingPass = '';
    pendingConfirm = '';
  }

  data = clone(draft);
  try {
    localStorage.setItem('portfolioData', JSON.stringify(data));
  } catch (e) {
    // storage not available, Copy / Download still work
  }
  render();
  return true;
}

function dataFileText() {
  return '// All the text of the website is in this file.\n' +
    '// Upload this file to GitHub to update the live website.\n' +
    'const siteData = ' + JSON.stringify(data, null, 2) + ';\n';
}

// ----- open / close -----
// The admin panel is hidden. Visitors do not see any Admin link.
// 1) Computer: press the Ctrl key two times quickly
// 2) Phone: tap the footer text (copyright line) 5 times
// 3) Or open the website address with #admin at the end
let lastCtrl = 0;
document.addEventListener('keydown', function (e) {
  if (e.key === 'Control' && !e.repeat) {
    const now = Date.now();
    if (now - lastCtrl < 600) {
      openAdmin();
      lastCtrl = 0;
    } else {
      lastCtrl = now;
    }
  }
  if (e.key === 'Escape') closeAdmin();
});

let taps = 0;
let tapTimer;
$('footer-text').addEventListener('click', function () {
  taps++;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(function () { taps = 0; }, 1500);
  if (taps >= 5) {
    taps = 0;
    openAdmin();
  }
});

if (location.hash === '#admin') {
  openAdmin();
}

// also works when #admin is added to an already opened page
window.addEventListener('hashchange', function () {
  if (location.hash === '#admin') openAdmin();
});

$('admin-close').addEventListener('click', closeAdmin);
$('admin').addEventListener('click', function (e) {
  if (e.target === $('admin')) closeAdmin();   // click on the dark area
});

$('admin-enter').addEventListener('click', login);
$('admin-pass').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') login();
});

// ----- tabs -----
$('admin-tabs').addEventListener('click', function (e) {
  const btn = e.target.closest('button[data-tab]');
  if (!btn) return;
  activeTab = btn.dataset.tab;
  buildTabs();
  renderTab(true);
});

// ----- typing in the boxes -----
$('admin-body').addEventListener('input', function (e) {
  const el = e.target;
  if (el.id === 'pw-new') { pendingPass = el.value; return; }
  if (el.id === 'pw-confirm') { pendingConfirm = el.value; return; }
  const k = el.dataset.k;
  if (!k) return;
  const value = el.dataset.type === 'lines' ? toLines(el.value) : el.value;

  if (el.dataset.flat) {
    draft[k] = value;
    return;
  }
  const item = el.closest('.item');
  const key = item.dataset.list;
  const i = Number(item.dataset.i);
  draft[key][i][k] = value;
  if (k === specs[key].nameKey) {
    item.querySelector('.item-title').textContent = value || ('New ' + specs[key].single);
  }
});

// ----- add / delete / move buttons -----
function swap(arr, a, b) {
  const t = arr[a];
  arr[a] = arr[b];
  arr[b] = t;
}

$('admin-body').addEventListener('click', function (e) {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;

  if (act === 'add') {
    const key = btn.dataset.list;
    draft[key].push(specs[key].blank());
    renderTab(false);
    const all = $('admin-body').querySelectorAll('.item');
    const last = all[all.length - 1];
    if (last) {
      last.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const first = last.querySelector('input, textarea');
      if (first) first.focus({ preventScroll: true });
    }
    return;
  }

  const item = btn.closest('.item');
  const key = item.dataset.list;
  const i = Number(item.dataset.i);

  if (act === 'del') {
    if (btn.dataset.sure) {              // second click: really delete
      item.classList.add('removing');
      setTimeout(function () {
        draft[key].splice(i, 1);
        renderTab(false);
      }, 250);
    } else {                             // first click: ask "Sure?"
      btn.dataset.sure = '1';
      btn.textContent = 'Sure?';
      setTimeout(function () {
        if (btn.isConnected) {
          delete btn.dataset.sure;
          btn.textContent = 'Delete';
        }
      }, 2500);
    }
  } else if (act === 'up' && i > 0) {
    swap(draft[key], i, i - 1);
    renderTab(false);
  } else if (act === 'down' && i < draft[key].length - 1) {
    swap(draft[key], i, i + 1);
    renderTab(false);
  }
});

// ----- bottom buttons -----
$('admin-save').addEventListener('click', async function () {
  if (await saveAll()) {
    showMsg('Saved. The website is updated in this browser. To show it to everyone: Copy data.js and paste it in GitHub.');
  }
});

$('admin-copy').addEventListener('click', async function () {
  if (!(await saveAll())) return;
  const text = dataFileText();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () {
      showMsg('data.js copied. Open data.js in GitHub, click the pencil icon, paste and commit.');
    }, function () {
      showMsg('Copy did not work here. Use Download data.js.', true);
    });
  } else {
    showMsg('Copy is not supported here. Use Download data.js.', true);
  }
});

$('admin-download').addEventListener('click', async function () {
  if (!(await saveAll())) return;
  const blob = new Blob([dataFileText()], { type: 'text/javascript' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data.js';
  a.click();
  showMsg('data.js downloaded. Upload it to your GitHub repository.');
});

$('admin-reset').addEventListener('click', function () {
  try { localStorage.removeItem('portfolioData'); } catch (e) { }
  data = clone(siteData);
  draft = clone(data);
  render();
  renderTab(false);
  showMsg('Reset to the original data.js.');
});
