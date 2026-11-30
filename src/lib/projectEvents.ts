const OPEN_PROJECT = 'sibam:open-project'

/** Ask the work section to open one case study, from anywhere on the page. */
export function openProject(slug: string) {
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT, { detail: slug }))
}

export function onOpenProject(handler: (slug: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail)
  window.addEventListener(OPEN_PROJECT, listener)
  return () => window.removeEventListener(OPEN_PROJECT, listener)
}
