export function HeroSection(content) {
  const statsMarkup = content.stats
    .map(
      (stat) => `
        <div class="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm backdrop-blur">
          <p class="text-white/60">${stat.label}</p>
          <p class="mt-1 text-2xl font-semibold text-white">${stat.value}</p>
        </div>
      `
    )
    .join('');

  return `
    <section id="main" class="relative overflow-hidden">
      <div class="absolute inset-0 -z-10">
        <div class="absolute left-1/2 top-[-10rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-primary-600/40 blur-3xl"></div>
        <div class="absolute right-[-8rem] top-[20rem] h-[20rem] w-[20rem] rounded-full bg-fuchsia-500/20 blur-[120px]"></div>
      </div>
      <div class="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-32 text-center sm:px-8 lg:flex-row lg:items-center lg:text-left">
        <div class="flex-1 space-y-10">
          <span class="inline-flex items-center gap-2 rounded-full border border-primary-500/40 bg-primary-500/10 px-4 py-1 text-sm font-medium text-primary-200">
            <span class="h-1.5 w-1.5 rounded-full bg-primary-400"></span>
            ${content.eyebrow}
          </span>
          <div class="space-y-6">
            <h1 class="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              ${content.title}
            </h1>
            <p class="text-lg text-white/70 sm:text-xl">
              ${content.subtitle}
            </p>
          </div>
          <div class="flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="${content.primaryCta.href}"
              class="w-full rounded-full bg-primary-500 px-8 py-3 text-center text-sm font-semibold shadow-lg shadow-primary-500/30 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200 sm:w-auto"
            >
              ${content.primaryCta.label}
            </a>
            <a
              href="${content.secondaryCta.href}"
              class="w-full rounded-full border border-white/20 px-8 py-3 text-center text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 sm:w-auto"
            >
              ${content.secondaryCta.label}
            </a>
          </div>
          <div class="grid gap-4 sm:grid-cols-3">
            ${statsMarkup}
          </div>
        </div>
        <div class="flex-1">
          <div class="relative mx-auto max-w-lg rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-primary-500/20">
            <div class="absolute inset-x-10 top-6 h-10 rounded-full bg-gradient-to-r from-primary-500/60 to-fuchsia-500/60 blur-3xl"></div>
            <div class="space-y-4">
              <div class="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div>
                  <p class="text-sm font-medium text-white">AI Narrative drafted</p>
                  <p class="text-xs text-white/60">11:45am \u2022 Product Adoption</p>
                </div>
                <span class="rounded-full bg-primary-500/20 px-3 py-1 text-xs font-semibold text-primary-200">
                  Live
                </span>
              </div>
              <div class="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                <p class="text-sm font-semibold text-white/90">Top recommended actions</p>
                <ul class="mt-4 space-y-3 text-left text-sm text-white/70">
                  <li class="flex items-start gap-3">
                    <span class="mt-0.5 h-2 w-2 rounded-full bg-primary-300"></span>
                    Launch activation experiment for new billing step
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-0.5 h-2 w-2 rounded-full bg-fuchsia-300"></span>
                    Notify success managers about Enterprise churn signals
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-0.5 h-2 w-2 rounded-full bg-emerald-300"></span>
                    Auto-publish retention story to executive digest
                  </li>
                </ul>
                <button class="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200" type="button">
                  View insight timeline
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
