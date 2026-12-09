export type WorkProject = {
  id: string
  title: string
  image: string
  /** Slug of src/content/projects/<report>.md shown in the project modal */
  report?: string
  /** External URL shown as "Visit project" inside the modal */
  url?: string
  tech: string[]
}

type WorkProjectCardProps = {
  project: WorkProject
  onOpen: (project: WorkProject) => void
}

export function WorkProjectCard({ project, onOpen }: WorkProjectCardProps) {
  const hasImage = project.image.trim().length > 0

  return (
    <button
      type="button"
      className="work-card work-card--link"
      aria-haspopup="dialog"
      aria-label={`${project.title} — open case study`}
      onClick={() => onOpen(project)}
    >
      <div className={`work-card-media${hasImage ? '' : ' is-placeholder'}`}>
        {hasImage ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <span className="work-card-placeholder-label work-card-title" aria-hidden>
            {project.title}
          </span>
        )}
      </div>
      <div className="work-card-body">
        <h3 className="work-card-title">{project.title}</h3>
        <ul className="work-card-tech" aria-label={`${project.title} tech stack`}>
          {project.tech.filter(Boolean).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </button>
  )
}
