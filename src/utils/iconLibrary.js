const iconMap = {
  sparkles: `<svg class="h-5 w-5 text-primary-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v4.5m0 9V21m4.95-12.45l-3.182.53a1.125 1.125 0 00-.916.916l-.53 3.182m.53 3.182l.53 3.182a1.125 1.125 0 00.916.916l3.182.53m-9.9-12.45l.53 3.182c.07.42-.08.845-.392 1.138L4.5 12m1.768 4.586l2.256-2.256c.293-.293.718-.462 1.138-.392l3.182.53" />
    </svg>`,
  beaker: `<svg class="h-5 w-5 text-primary-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v6.75M14.25 3v6.75m-8.954 9.75h13.708c.777 0 1.321-.754 1.08-1.5L17.03 10.5H6.97l-3.054 7.5c-.24.746.303 1.5 1.08 1.5z" />
    </svg>`,
  signal: `<svg class="h-5 w-5 text-primary-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6m0 0h-6m6 0v6" />
    </svg>`,
  users: `<svg class="h-5 w-5 text-primary-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M18 20a2 2 0 002-2v-1a4 4 0 00-4-4h-1m-6 7a2 2 0 01-2-2v-1a4 4 0 014-4h1m3-4a3 3 0 110-6 3 3 0 010 6zm-6 0a3 3 0 110-6 3 3 0 010 6z" />
    </svg>`
};

export function renderIcon(name) {
  return iconMap[name] || '';
}
