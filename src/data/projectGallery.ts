import { showcaseProjects } from './showcaseProjects'

export type GalleryImage = { src: string; alt: string }

/**
 * Carousel images for the Work modal, in order:
 *  1. the card's cover image
 *  2. matching screenshots from showcase_landing (via showcaseProjects.ts)
 *  3. any images dropped into src/content/projects/<slug>/ (sorted by filename)
 */
const folderImages = import.meta.glob<string>(
  '../content/projects/*/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP,gif,svg}',
  { query: '?url', import: 'default', eager: true },
)

const showcaseFiles = import.meta.glob<string>(
  '../../showcase_landing/*/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP,gif,svg}',
  { query: '?url', import: 'default', eager: true },
)

const baseName = (path: string) => path.split('/').at(-1)!.split('?')[0]

/**
 * Resolve an image referenced inside a case study markdown file.
 * Accepts a bare filename ("01-home.png") from the project's own folder,
 * or any file in showcase_landing/ by filename. Absolute URLs pass through.
 */
export function resolveProjectImage(slug: string | undefined, ref: string): string | null {
  if (/^(https?:)?\/\//.test(ref) || ref.startsWith('/')) return ref
  const name = baseName(ref)
  if (slug) {
    const own = Object.keys(folderImages).find(
      (path) => path.split('/').at(-2) === slug && baseName(path) === name,
    )
    if (own) return folderImages[own]
  }
  const shared = Object.keys(showcaseFiles).find((path) => baseName(path) === name)
  return shared ? showcaseFiles[shared] : null
}

/** Image refs used inline in a markdown file (so the carousel can skip them). */
export function getInlineImageRefs(markdown: string | null): string[] {
  if (!markdown) return []
  const body = markdown.replace(/<!--[\s\S]*?-->/g, '')
  return [...body.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)].map((m) => m[1])
}

/** showcaseProjects id -> work report slug */
const SHOWCASE_TO_SLUG: Record<string, string> = {
  'go-daikin-phase-4': 'go-daikin-phase-4',
  'my-acson': 'my-acson',
  'c-arot': 'c-arot',
  'shiba-watch-tracker': 'shiba-watch-tracker',
  'kami-inventory': 'kami-inventory',
}

function toAlt(fileName: string, title: string) {
  const label = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
  return label ? `${title} — ${label}` : `${title} screenshot`
}

export function getProjectGallery(
  slug: string | undefined,
  title: string,
  cover: string,
  exclude: string[] = [],
): GalleryImage[] {
  const images: GalleryImage[] = []
  const seen = new Set<string>()
  const skip = new Set(exclude.map((src) => src.split('?')[0]))
  const add = (src: string, alt: string) => {
    const id = src.split('?')[0]
    if (!src || seen.has(id) || skip.has(id)) return
    seen.add(id)
    images.push({ src, alt })
  }

  add(cover, title)
  if (!slug) return images

  showcaseProjects
    .filter((project) => SHOWCASE_TO_SLUG[project.id] === slug)
    .forEach((project) => project.images.forEach((img) => add(img.src, img.alt)))

  Object.keys(folderImages)
    .filter((path) => path.split('/').at(-2) === slug)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .forEach((path) => add(folderImages[path], toAlt(path.split('/').at(-1)!, title)))

  return images
}
