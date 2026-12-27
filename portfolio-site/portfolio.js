const stack = [['C# & .NET', 'Modular REST APIs for insurance quote workflows, Entity Framework APIs for banking, and a containerized backend for my own developer tool.', 'lloyds', 'See the insurance project'],
  ['Angular', 'Responsive screens, Angular Material components, multi-step forms, and data binding. Used in enterprise onboarding, insurance workflows, and DevVault.', 'lloyds', 'See Lloyd’s Rater'],
  ['SQL & EF Core', 'Entity Framework data access for business applications, SQL in insurance workflows, and Neon PostgreSQL for storing developer work in DevVault.', 'devvault', 'See DevVault'],
  ['API integrations', 'Centralized service layers for third-party vendor APIs in the insurance application. GitHub OAuth and Gemini integration in my personal project.', 'lloyds', 'See Lloyd’s Rater'],
  ['Testing & delivery', 'Unit tests with xUnit/NUnit, structured logging, and error handling. Supported delivery with Bitbucket, Jenkins, and Red Hat OpenShift.', 'pnc', 'See the banking work'],
  ['AI in DevVault', 'Integrated Gemini AI to turn raw Git diffs into release notes, semantic version suggestions, and professional content.', 'devvault', 'Explore the personal project']];
const menu = document.querySelector('#menu');
const panel = document.querySelector('#navigation-panel');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
panel.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));
const themeButton = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}
let initialDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
try {
  const saved = localStorage.getItem('vinith-theme');
  if (saved) initialDark = saved === 'dark';
} catch { }
setTheme(initialDark);
themeButton.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('vinith-theme', document.documentElement.dataset.theme); } catch { }
});

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const sections = all('main section');
const links = all('nav a');
const progress = $('.progress');
function scrollState() {
  const length = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, length)) + ')';
  const atEnd = scrollY >= length - 2;
  const current = atEnd ? sections.at(-1) :
    sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .33).at(-1) || sections[0];
  links.forEach(a => {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
new ResizeObserver(scrollState).observe(document.body);
addEventListener('scroll', scrollState, {passive:true});
scrollState();

const technologies = all('[data-stack]');
technologies.forEach((button, index) => {
  button.addEventListener('click', () => {
    const [title, description, id, label] = stack[index];
    technologies.forEach(t => t.setAttribute('aria-pressed', String(t === button)));
    $('#stack-title').textContent = title;
    $('#stack-text').textContent = description;
    $('#stack-link').href = '#' + id;
    $('#stack-link').textContent = label;
  });
});

const projects = all('.case');
const filters = all('[data-filter]');
filters.forEach(b => b.onclick = () => {
  filters.forEach(t => t.setAttribute('aria-pressed', t === b));
  projects.forEach(c => c.hidden = b.dataset.filter !== 'all' && c.dataset.group !== b.dataset.filter);
});

function openCase(id, ids) {
  const dialog = $('#case-' + id);
  const index = ids.indexOf(id);
  dialog.querySelector('.browse span').textContent = (index+1) + ' / ' + ids.length;
  dialog.querySelectorAll('[data-move]').forEach(b => b.onclick = () => {
    const next = (index + Number(b.dataset.move) + ids.length) % ids.length;
    dialog.close();
    openCase(ids[next],ids);
  });
  dialog.showModal();
  dialog.scrollTop = 0;
}
all('[data-case]').forEach(b => b.onclick = () =>
  openCase(b.dataset.case, projects.filter(c => !c.hidden).map(c => c.id)));
// Reveal the linked project before the browser follows its anchor.
$('#stack-link').addEventListener('click', event => {
  const target = $(event.currentTarget.hash);
  if (target.hidden) $('[data-filter="all"]').click();
});
all('.case-dialog').forEach(d => {
  d.querySelector('.close-case').onclick = () => d.close();
  d.onclick = e => {
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right ||
        e.clientY < r.top || e.clientY > r.bottom)) d.close();
  };
});

const copy = $('#copy');
let resetCopy;
copy.onclick = async () => {
  const email = $('a[href^="mailto:"]').href.slice(7);
  try {
    await navigator.clipboard.writeText(email);
    copy.textContent = 'Email copied';
    clearTimeout(resetCopy);
    resetCopy = setTimeout(() => copy.textContent = 'Copy email',2400);
  } catch {
    window.prompt('Copy my email address',email);
  }
};
