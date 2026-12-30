/**
 * The hero's entrance waits for the loading screen. Until startHero() runs, the
 * page carries the is-loading class, which holds every hero animation on its first frame.
 */
let go: () => void = () => {}
export const heroStart = new Promise<void>((resolve) => {
  go = resolve
})

export function startHero() {
  performance.mark('hero-start')
  document.documentElement.classList.remove('is-loading')
  go()
}
