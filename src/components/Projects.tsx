import type { Project } from '../data'
import { ProjectCard } from './ProjectCard'
import { Section } from './Section'

type ProjectsProps = {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section
      id="projects"
      eyebrow="Projetos"
      title="Veja o que já fiz, sozinho e em equipe."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
