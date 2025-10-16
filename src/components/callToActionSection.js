export function CallToActionSection(content) {
  return `
    <section class="relative overflow-hidden py-24">
      <div class="absolute inset-0 -z-10">
        <div class="absolute left-[-10rem] top-0 h-64 w-64 rounded-full bg-primary-600/30 blur-[120px]"></div>
        <div class="absolute right-[-10rem] bottom-0 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-[120px]"></div>
      </div>
      <div class="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-primary-500/25">
        <h2 class="text-3xl font-semibold text-white sm:text-4xl">${content.title}</h2>
        <p class="mt-4 text-sm text-white/70 sm:text-base">${content.description}</p>
        <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="${content.primaryCta.href}"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
          >
            ${content.primaryCta.label}
          </a>
          <a
            href="${content.secondaryCta.href}"
            class="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/80 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
          >
            ${content.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  `;
}
