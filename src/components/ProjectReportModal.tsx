import { useCallback, useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { getLenis } from '../hooks/useSmoothScroll'
import { Markdown } from '../lib/markdown'
import { getProjectReport } from '../data/projectReports'
import { getInlineImageRefs, getProjectGallery, resolveProjectImage } from '../data/projectGallery'
import { ImageCarousel } from './ImageCarousel'
import type { WorkProject } from './WorkProjectCard'

type ProjectReportModalProps = {
  project: WorkProject | null
  onClose: () => void
}

function getVisitHref(project: WorkProject) {
  const url = project.url?.trim()
  return url && /^https?:\/\//.test(url) ? url : null
}

export function ProjectReportModal({ project, onClose }: ProjectReportModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const lenis = getLenis()
    lenis?.stop()
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    scrollRef.current?.scrollTo({ top: 0 })
    closeRef.current?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.overflow = prevOverflow
      lenis?.start()
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [project, onClose])

  const report = project ? getProjectReport(project.report) : null

  const resolveImage = useCallback(
    (ref: string) => resolveProjectImage(project?.report, ref),
    [project],
  )

  // Images placed inline in the write-up are left out of the top carousel.
  const gallery = useMemo(() => {
    if (!project) return []
    const inline = getInlineImageRefs(report)
      .map((ref) => resolveProjectImage(project.report, ref))
      .filter((src): src is string => Boolean(src))
    return getProjectGallery(project.report, project.title, project.image, inline)
  }, [project, report])

  if (!project) return null

  const visitHref = getVisitHref(project)
  const tech = project.tech.filter(Boolean)
  const titleId = `report-title-${project.id}`

  return createPortal(
    <div className="report-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className="report-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="report-modal-close"
          onClick={onClose}
          aria-label="Close case study"
        >
          <span aria-hidden>×</span>
        </button>

        <div ref={scrollRef} className="report-modal-scroll" data-lenis-prevent>
          {gallery.length ? (
            <div className="report-modal-hero">
              <ImageCarousel key={project.id} images={gallery} label={`${project.title} screenshots`} />
            </div>
          ) : null}

          <header className="report-modal-header">
            <span className="report-modal-kicker">Case study</span>
            <h2 id={titleId} className="report-modal-title">
              {project.title}
            </h2>
            {tech.length ? (
              <ul className="work-card-tech report-modal-tech" aria-label="Tech stack">
                {tech.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
            {visitHref ? (
              <a
                className="report-modal-visit"
                href={visitHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit project <span aria-hidden>↗</span>
              </a>
            ) : null}
          </header>

          <article className="report-modal-body">
            {report ? (
              <Markdown source={report} resolveImage={resolveImage} />
            ) : (
              <p className="report-modal-empty">Write-up coming soon.</p>
            )}
          </article>
        </div>
      </div>
    </div>,
    document.body,
  )
}
