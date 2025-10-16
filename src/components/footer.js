export function Footer() {
  const footerLinks = [
    {
      title: 'Product',
      items: [
        { label: 'Overview', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Transformations', href: '#transformations' },
        { label: 'Security', href: '/security' }
      ]
    },
    {
      title: 'Company',
      items: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' }
      ]
    },
    {
      title: 'Resources',
      items: [
        { label: 'Docs', href: '/docs' },
        { label: 'Blog', href: '/blog' },
        { label: 'Support', href: '/support' }
      ]
    }
  ];

  const columns = footerLinks
    .map(
      (column) => `
        <div class="space-y-3">
          <h3 class="text-sm font-semibold text-white/80">${column.title}</h3>
          <ul class="space-y-2 text-sm text-white/60">
            ${column.items
              .map(
                (item) => `
                  <li>
                    <a href="${item.href}" class="transition hover:text-white">${item.label}</a>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>
      `
    )
    .join('');

  return `
    <footer class="mt-24 border-t border-white/10 bg-slate-950/80 py-12">
      <div class="mx-auto flex max-w-6xl flex-col gap-12 px-6 sm:px-8 md:flex-row md:justify-between">
        <div class="space-y-4">
          <a href="#" class="flex items-center gap-2 text-lg font-semibold text-white">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 via-fuchsia-500 to-indigo-500 text-base text-white">
              PL
            </span>
            PulseLabs
          </a>
          <p class="max-w-sm text-sm text-white/60">
            PulseLabs helps modern teams transform raw product data into clear, confident decisions powered by AI.
          </p>
          <p class="text-xs text-white/40">&copy; ${new Date().getFullYear()} PulseLabs. All rights reserved.</p>
        </div>
        <div class="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          ${columns}
        </div>
      </div>
    </footer>
  `;
}
