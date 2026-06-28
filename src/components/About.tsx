import { Section } from './Section'

type AboutProps = {
  body: string[]
  current: string
  skills: string[]
}

export function About({ body, current, skills }: AboutProps) {
  return (
    <Section
      id="about"
      eyebrow="Sobre"
      title="Clareza visual, codigo organizado e foco na experiencia."
      description={current}
    >
      <div className="space-y-8">
        <div className="space-y-5 text-lg leading-8 text-zinc-700 dark:text-zinc-300">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias e areas de atuacao">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
