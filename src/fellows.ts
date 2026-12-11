import { fellows, projects } from './fellows-data';
import type { Fellow, Project } from './fellows-data';

const LINKEDIN_PATH =
  'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z';

const fellowByName = new Map(fellows.map((f) => [f.name, f]));

function initials(name: string): string {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

function renderFellows(items: Fellow[]): void {
  const el = document.getElementById('fellow-grid');
  if (!el) return;
  el.innerHTML = items
    .map((f) => {
      const avatar = f.image
        ? `<img class="fellow-avatar" src="${f.image}" alt="${f.name}" loading="lazy">`
        : `<span class="fellow-avatar fellow-initials" aria-hidden="true">${initials(f.name)}</span>`;
      const linkedin = f.link
        ? `<a class="fellow-linkedin" href="${f.link}" target="_blank" rel="noopener noreferrer" aria-label="${f.name} on LinkedIn" title="LinkedIn">
             <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="${LINKEDIN_PATH}"/></svg>
           </a>`
        : '';
      return `
      <article class="card fellow-card reveal">
        ${linkedin}
        ${avatar}
        <h3>${f.name}</h3>
      </article>`;
    })
    .join('');
}

function renderProjects(items: Project[]): void {
  const el = document.getElementById('project-grid');
  if (!el) return;
  el.innerHTML = items
    .map((p) => {
      const people = p.fellows
        .map((name) => {
          const f = fellowByName.get(name);
          const avatar = f && f.image
            ? `<img class="mini-avatar" src="${f.image}" alt="" loading="lazy">`
            : `<span class="mini-avatar mini-initials" aria-hidden="true">${initials(name)}</span>`;
          return `<li class="project-fellow">${avatar}<span>${name}</span></li>`;
        })
        .join('');

      const links = [
        p.artifactUrl
          ? `<a class="project-link" href="${p.artifactUrl}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">📦</span> Artifact</a>`
          : '',
        p.slidesUrl
          ? `<a class="project-link" href="${p.slidesUrl}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">📊</span> Slides</a>`
          : '',
      ].join('');

      return `
      <article class="card project-card reveal">
        <h3>${p.title}</h3>
        <ul class="project-fellows">${people}</ul>
        ${links ? `<div class="project-links">${links}</div>` : ''}
      </article>`;
    })
    .join('');
}

// If a photo file is missing, swap the broken image for an initials circle
function attachAvatarFallbacks(): void {
  document.querySelectorAll<HTMLImageElement>('img.fellow-avatar, img.mini-avatar').forEach((img) => {
    img.addEventListener('error', () => {
      const isMini = img.classList.contains('mini-avatar');
      const name = isMini ? img.nextElementSibling?.textContent ?? '' : img.alt;
      const span = document.createElement('span');
      span.className = isMini ? 'mini-avatar mini-initials' : 'fellow-avatar fellow-initials';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = initials(name);
      img.replaceWith(span);
    });
  });
}

renderFellows(fellows);
renderProjects(projects);
attachAvatarFallbacks();

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Scroll reveal (same behaviour as main.ts)
const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}