import { LineReveal } from '@/components/motion/LineReveal'
import { ButtonLink } from '@/components/ui/ButtonLink'
import type { Dictionary } from '@/i18n/dictionary'
import type { ProjectSummary } from '@/lib/projects/schema'

type Props = {
  project: ProjectSummary
  dict: Pick<Dictionary, 'caseStudy' | 'disciplines' | 'a11y'>
}

function Meta({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="label text-muted">{term}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  )
}

export function CaseHeader({ project, dict }: Props) {
  const c = dict.caseStudy
  return (
    <header className="gutter-x pt-40 pb-12">
      <LineReveal lines={[project.title]} className="text-display font-semibold" />
      <p className="mt-8 max-w-2xl text-xl text-paper/90">{project.summary}</p>
      {project.concept ? (
        <p role="note" className="mt-6 inline-block border border-line px-3 py-2 label text-muted">
          {c.concept}
        </p>
      ) : null}
      <dl className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        <Meta term={c.client}>{project.client}</Meta>
        <Meta term={c.year}>{project.year}</Meta>
        <Meta term={c.disciplines}>
          {project.disciplines.map((d) => dict.disciplines[d]).join(', ')}
        </Meta>
        <Meta term={c.services}>{project.services.join(', ')}</Meta>
      </dl>
      {project.liveUrl || project.repoUrl ? (
        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <ButtonLink href={project.liveUrl} external externalLabel={dict.a11y.external}>
              {c.live}
            </ButtonLink>
          ) : null}
          {project.repoUrl ? (
            <ButtonLink
              href={project.repoUrl}
              variant="outline"
              external
              externalLabel={dict.a11y.external}
            >
              {c.repo}
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
      {project.placeholder ? (
        <p role="note" className="mt-10 border border-dashed border-line p-4 label text-muted">
          {c.placeholderNotice}
        </p>
      ) : null}
    </header>
  )
}
