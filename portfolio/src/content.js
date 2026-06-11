export const about = [
  { lead: true, text: 'I’m Ellizabeth — a creative developer who makes the web move.' },
  { text: '5+ years building interactive experiences: WebGL scenes, kinetic typography, scroll-driven storytelling, and the boring-but-vital plumbing that keeps them fast and accessible.' },
  { text: 'I care about the details — easing curves, frame budgets, focus states — because that’s where an interface starts to feel alive.' },
];

export const projects = [
  {
    title: 'Orbital',
    desc: 'A WebGL data visualization mapping satellite trajectories in real time.',
    tags: ['Three.js', 'WebGL', 'D3'],
    year: '2026',
    color: 'var(--accent)',
  },
  {
    title: 'Type/Set',
    desc: 'A kinetic typography toy — type a phrase, watch it dance.',
    tags: ['anime.js', 'Canvas'],
    year: '2025',
    color: 'var(--c-blue)',
  },
  {
    title: 'Pulse',
    desc: 'Generative audio visualizer driven by the Web Audio API.',
    tags: ['Web Audio', 'GLSL'],
    year: '2025',
    color: 'var(--c-green)',
  },
  {
    title: 'Gridlock',
    desc: 'A CSS grid playground for prototyping editorial layouts.',
    tags: ['CSS', 'Vite'],
    year: '2024',
    color: 'var(--c-violet)',
  },
];

export const skills = [
  'JavaScript', 'TypeScript', 'Three.js', 'WebGL', 'anime.js', 'GLSL',
  'Node.js', 'CSS', 'SVG', 'Vite', 'Accessibility', 'Performance',
];

export const socials = [
  { label: 'github', href: '#' },
  { label: 'codepen', href: '#' },
  { label: 'mastodon', href: '#' },
];

export function renderContent() {
  document.querySelector('#about-body').innerHTML = about
    .map((p) => `<p class="${p.lead ? 'lead' : ''}" data-reveal>${p.text}</p>`)
    .join('');

  document.querySelector('#work-grid').innerHTML = projects
    .map(
      (p, i) => `
      <a class="work-card" href="#" style="--card-accent: ${p.color}" data-reveal>
        <span class="index">(0${i + 1})</span>
        <span class="arrow" aria-hidden="true">→</span>
        <h3>${p.title}</h3>
        <p class="desc">${p.desc}</p>
        <span class="meta">
          <span class="tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</span>
          <span>${p.year}</span>
        </span>
      </a>`
    )
    .join('');

  document.querySelector('#skills-list').innerHTML = skills
    .map((s) => `<li data-reveal>${s}</li>`)
    .join('');

  document.querySelector('#socials').innerHTML = socials
    .map((s) => `<a href="${s.href}">${s.label}</a>`)
    .join('');
}
