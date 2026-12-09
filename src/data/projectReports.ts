/**
 * Project reports shown in the Work modal.
 * One markdown file per project in src/content/projects/<report>.md,
 * where <report> matches the "report" field in workProjects.json.
 */
const reportFiles = import.meta.glob<string>('../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const reports: Record<string, string> = Object.fromEntries(
  Object.entries(reportFiles).map(([path, raw]) => [
    path.split('/').pop()!.replace(/\.md$/, ''),
    raw,
  ]),
)

export function getProjectReport(slug?: string): string | null {
  if (!slug) return null
  return reports[slug] ?? null
}
