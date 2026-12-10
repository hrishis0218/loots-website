import type { Metadata } from 'next'
import { PageHeader, Section } from '@/components/page-shell'
import { MemberCard } from '@/components/member-card'
import { memberGroups, formerMembers } from '@/data/members'

export const metadata: Metadata = { title: 'Team' }

export default function TeamPage() {
  return (
    <>
      <PageHeader eyebrow="Team" title="Laboratory members" />
      {memberGroups.map((group) => (
        <Section key={group.title} title={group.title}>
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {group.members.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </div>
        </Section>
      ))}
      {formerMembers.length > 0 && (
        <div className="editorial-band"><Section title="Former members">
          <ul className="grid gap-x-10 border-t pt-2 sm:grid-cols-2">
            {formerMembers.map((m) => (
              <li key={m.name} className="flex justify-between gap-4 border-b py-3 text-sm">
                <span className="font-medium">{m.name}</span>
                <span className="text-muted-foreground">{m.role}</span>
              </li>
            ))}
          </ul>
        </Section></div>
      )}
    </>
  )
}
