export function Navigation() {
  const links = [
    { href: '#features', label: 'Features' },
    { href: '#transformations', label: 'Transformations' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Testimonials' }
  ];

  const linkMarkup = links
    .map(
      (link) => `
        <a
          href="${link.href}"
          class="text-sm font-medium text-white/70 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
        >
          ${link.label}
        </a>
      `
    )
    .join('');

  return `
    <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-8">
        <a href="#" class="flex items-center gap-2 text-lg font-semibold text-white">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 via-fuchsia-500 to-indigo-500 text-base text-white">
            PL
          </span>
          PulseLabs
        </a>
        <nav class="hidden items-center gap-6 md:flex" aria-label="Primary">
          ${linkMarkup}
        </nav>
        <div class="flex items-center gap-3">
          <a
            href="/login"
            class="hidden text-sm font-medium text-white/70 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200 sm:inline-flex"
          >
            Log in
          </a>
          <a
            href="/signup"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow shadow-primary-500/30 transition hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
          >
            Start free
          </a>
        </div>
      </div>
    </header>
  `;
}
