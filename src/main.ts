import './style.css';
import { projects, type Project } from './projects.ts';

const escapeHtml = (text: string): string =>
   String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

const card = (project: Project): string => {
   const links = project.links
      .filter((link) => link.href)
      .map(
         (link) =>
            `<a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer"
                class="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-200 dark:hover:text-white">
                ${escapeHtml(link.label)} ↗</a>`,
      )
      .join('');
   const stack = project.stack
      .map(
         (tech) =>
            `<li class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">${escapeHtml(tech)}</li>`,
      )
      .join('');

   return `
      <article class="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
         <h3 class="text-lg font-semibold text-slate-900 dark:text-white">${escapeHtml(project.name)}</h3>
         <p class="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">${escapeHtml(project.tagline)}</p>
         <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(project.description)}</p>
         <ul class="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">${stack}</ul>
         ${links ? `<div class="mt-auto flex flex-wrap gap-2 pt-5">${links}</div>` : ''}
      </article>`;
};

const projectsEl = document.querySelector<HTMLDivElement>('#projects');
const yearEl = document.querySelector<HTMLSpanElement>('#year');
if (projectsEl) projectsEl.innerHTML = projects.map(card).join('');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
