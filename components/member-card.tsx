import Image from 'next/image'
import type { Member } from '@/data/members'

const linkLabels: Record<keyof Member['links'], string> = {
  institutional: 'RBI profile',
  orcid: 'ORCID',
  scholar: 'Google Scholar',
  researchgate: 'ResearchGate',
  linkedin: 'LinkedIn',
}

function initials(name: string) {
  const parts = name.split(' ')
  return `${parts[0][0]}${parts[parts.length - 1][0]}`
}

export function MemberCard({ member }: { member: Member }) {
  const links = (Object.keys(linkLabels) as (keyof Member['links'])[]).filter((k) => member.links[k])

  return (
    <article className="flex gap-5 border-t py-6">
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          width={88}
          height={88}
          className="size-20 shrink-0 rounded-md object-cover md:size-22"
        />
      ) : (
        <div
          className="flex size-20 shrink-0 items-center justify-center rounded-md bg-accent font-mono text-lg font-semibold text-accent-foreground md:size-22"
          aria-hidden="true"
        >
          {initials(member.name)}
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-1.5">
        <h3 className="font-semibold leading-tight">{member.name}</h3>
        <p className="text-sm text-primary">{member.position}</p>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{member.interests}</p>
        {member.note && <p className="text-xs text-muted-foreground">{member.note}</p>}
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {member.email && (
            <a href={`mailto:${member.email}`} className="break-all text-foreground hover:text-primary">
              {member.email}
            </a>
          )}
          {member.phone && <span className="text-muted-foreground">{member.phone}</span>}
        </div>
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {links.map((k) => (
              <li key={k}>
                <a href={member.links[k]} target="_blank" rel="noreferrer" className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                  {linkLabels[k]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
