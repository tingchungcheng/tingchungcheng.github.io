// Lets other sections (e.g. About → Experience) jump to Work and open a project's modal
// without lifting WorkSection's modal state into App.

const OPEN_WORK_PROJECT = 'portfolio:open-work-project'

export function openWorkProject(projectId: string) {
  window.dispatchEvent(new CustomEvent<string>(OPEN_WORK_PROJECT, { detail: projectId }))
}

export function onOpenWorkProject(handler: (projectId: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail)
  window.addEventListener(OPEN_WORK_PROJECT, listener)
  return () => window.removeEventListener(OPEN_WORK_PROJECT, listener)
}
