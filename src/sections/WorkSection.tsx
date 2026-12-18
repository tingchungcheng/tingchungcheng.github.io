import { useCallback, useEffect, useState } from 'react'
import { ProjectReportModal } from '../components/ProjectReportModal'
import { RevealText } from '../components/RevealText'
import { WorkProjectCard, type WorkProject } from '../components/WorkProjectCard'
import { workProjects } from '../data/workProjects'
import { trackButtonClick } from '../lib/analytics'
import { onOpenWorkProject } from '../lib/workProjectNav'
import { scrollToSection } from '../hooks/useSmoothScroll'

export function WorkSection() {
  const [activeProject, setActiveProject] = useState<WorkProject | null>(null)

  const openProject = useCallback((project: WorkProject) => {
    trackButtonClick('work_case_study', { project_id: project.id })
    setActiveProject(project)
  }, [])

  const closeProject = useCallback(() => setActiveProject(null), [])

  // Opened from elsewhere (About → Experience): scroll here first, then show the modal.
  useEffect(
    () =>
      onOpenWorkProject((projectId) => {
        const project = workProjects.find((item) => item.id === projectId)
        if (!project) return
        scrollToSection('work', () => openProject(project))
      }),
    [openProject],
  )

  return (
    <section id="work" className="section work-section editorial-work">
      <div className="section-inner work-section-inner">
        <div className="editorial-section-head work-section-head">
          <span>03 / Selected work</span>
          <span>{String(workProjects.length).padStart(2, '0')} projects, give or take</span>
        </div>
        <div className="work-intro">
          <RevealText as="h2" delay={0}>
            Things I&apos;ve shipped, shaped and still tinkering with.
          </RevealText>
          <RevealText as="p" delay={100}>
            A small archive of products, prototypes and experiments across
            mobile, web, cloud and machine learning.
          </RevealText>
        </div>
        <ul className="work-grid">
          {workProjects.map((project, index) => (
            <li key={project.id}>
              <RevealText delay={80 + index * 60}>
                <WorkProjectCard project={project} onOpen={openProject} />
              </RevealText>
            </li>
          ))}
        </ul>
      </div>
      <ProjectReportModal project={activeProject} onClose={closeProject} />
    </section>
  )
}
