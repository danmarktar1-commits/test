import { renderIcon } from '../utils/iconLibrary.js';

export function FeatureGrid(features) {
  const featureCards = features
    .map((feature) => {
      const icon = renderIcon(feature.icon);
      return `
        <div class="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-8 transition hover:border-primary-500/60 hover:from-white/10">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-200">
            ${icon}
            ${feature.badge}
          </span>
          <h3 class="mt-6 text-xl font-semibold text-white">${feature.title}</h3>
          <p class="mt-3 text-sm text-white/70">${feature.description}</p>
          <span class="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary-500/20 blur-3xl transition group-hover:bg-primary-500/30"></span>
        </div>
      `;
    })
    .join('');

  return `
    <section id="features" class="relative border-t border-white/5 bg-slate-950/40 py-24">
      <div class="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/60 via-slate-950 to-slate-950"></div>
      <div class="mx-auto flex max-w-6xl flex-col gap-10 px-6 sm:px-8">
        <div class="space-y-4 text-center">
          <h2 class="text-3xl font-semibold text-white sm:text-4xl">Designed for the full lifecycle</h2>
          <p class="max-w-2xl mx-auto text-balance text-sm text-white/70 sm:text-base">
            Every workflow comes with intelligence baked in, so teams stay aligned from discovery to scale.
          </p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2">
          ${featureCards}
        </div>
      </div>
    </section>
  `;
}
