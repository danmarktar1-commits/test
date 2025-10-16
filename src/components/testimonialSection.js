export function TestimonialSection(testimonials) {
  const cards = testimonials
    .map(
      (testimonial) => `
        <figure class="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-left shadow-lg shadow-primary-500/15">
          <blockquote class="text-lg text-white/80">
            &ldquo;${testimonial.quote}&rdquo;
          </blockquote>
          <figcaption class="mt-6 flex items-center gap-4">
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20 text-sm font-semibold text-primary-100">
              ${testimonial.avatarInitials}
            </div>
            <div>
              <p class="text-sm font-semibold text-white">${testimonial.name}</p>
              <p class="text-xs text-white/60">${testimonial.role}</p>
            </div>
          </figcaption>
        </figure>
      `
    )
    .join('');

  return `
    <section id="testimonials" class="relative border-t border-white/5 bg-slate-950/60 py-24">
      <div class="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-primary-500/10 via-transparent to-transparent"></div>
      <div class="mx-auto flex max-w-5xl flex-col gap-10 px-6 text-center sm:px-8">
        <div class="space-y-3">
          <h2 class="text-3xl font-semibold text-white sm:text-4xl">Loved by modern product teams</h2>
          <p class="text-sm text-white/70 sm:text-base">
            From hyper-growth startups to global enterprises, PulseLabs powers confident product decisions.
          </p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
