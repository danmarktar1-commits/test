export function TransformationCarousel(stories) {
  const slides = stories
    .map(
      (story, index) => `
        <article
          class="transformation-slide ${index === 0 ? 'is-active' : 'hidden'} flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br ${story.color} p-8 text-left shadow-lg shadow-primary-500/20"
          data-story-id="${story.id}"
          role="group"
          aria-roledescription="slide"
          aria-label="${story.customer} transformation"
        >
          <header class="space-y-2">
            <p class="text-xs uppercase tracking-wide text-white/60">${story.customer}</p>
            <h3 class="text-2xl font-semibold text-white">${story.headline}</h3>
          </header>
          <div class="grid gap-6 text-sm text-white/80 lg:grid-cols-2">
            <div class="space-y-3">
              <p class="text-white/60">Before PulseLabs</p>
              <p>${story.before}</p>
            </div>
            <div class="space-y-3">
              <p class="text-white/60">After PulseLabs</p>
              <p>${story.after}</p>
            </div>
          </div>
          <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500/30 text-lg font-semibold text-white">
              ${story.metricValue}
            </div>
            <div>
              <p class="text-xs uppercase tracking-wide text-white/60">${story.metricLabel}</p>
              <p class="text-sm text-white/80">Verified within 30 days</p>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  const indicators = stories
    .map(
      (story, index) => `
        <button
          type="button"
          class="carousel-indicator h-2 w-10 rounded-full bg-white/15 ${index === 0 ? 'bg-white/60' : ''}"
          data-target="${story.id}"
          aria-label="Show ${story.customer} transformation"
          aria-current="${index === 0}"
        ></button>
      `
    )
    .join('');

  return `
    <section id="transformations" class="relative border-t border-white/5 py-24">
      <div class="mx-auto flex max-w-6xl flex-col gap-12 px-6 sm:px-8">
        <header class="space-y-4 text-center">
          <h2 class="text-3xl font-semibold text-white sm:text-4xl">Real transformations, on repeat</h2>
          <p class="mx-auto max-w-2xl text-sm text-white/70 sm:text-base">
            Explore before-and-after moments sourced from millions of PulseLabs product experiments and insights.
          </p>
        </header>
        <div class="relative overflow-hidden">
          <div class="grid gap-6" data-carousel>
            ${slides}
          </div>
          <div class="mt-10 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <button
                type="button"
                class="carousel-control inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-primary-500/50 hover:text-primary-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
                data-direction="prev"
                aria-label="Previous transformation"
              >
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                type="button"
                class="carousel-control inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-primary-500/50 hover:text-primary-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
                data-direction="next"
                aria-label="Next transformation"
              >
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5L15.75 12l-7.5 7.5" />
                </svg>
              </button>
            </div>
            <div class="flex items-center gap-2" role="tablist" aria-label="Customer transformations">
              ${indicators}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
