import type { Metadata } from 'next';
import Image from 'next/image';
import clsx from 'clsx';
import { Mail, UserRound } from 'lucide-react';
import { data } from 'latex-docs';

export const metadata: Metadata = {
  title: 'Oktatók | Matematika G1 és G1F',
  description: 'A Matematika G1 és G1F oktatói és demonstrátorai.',
  robots: { index: false },
};

const { lecturer, practicals } = data.G1;
const featuredInstructors = [
  {
    name: lecturer,
    role: 'A tárgy előadója',
    portrait: '/static/instructors/szilagyi-brigitta.jpg',
  },
  {
    name: 'Kun László Ákos',
    role: 'Vezető oktatásszervező',
    portrait: '/static/instructors/kun-laszlo-akos.jpg',
  },
];
const g1fInstructor = 'Fazekas Julianna';
const instructorEmails: Record<string, string> = {
  'Csányi Balázs': 'csanyibazsi05@gmail.com',
  'Dr. Szilágyi Brigitta': 'szilagyibr@gmail.com',
  'Farkas Bence': 'bencefa23@gmail.com',
  'Fazekas Julianna': 'julcsi.fazekas04@gmail.com',
  'Frey Máté': 'matefrey20@gmail.com',
  'Horváth-Tőkés Konrád': 'konradhorvathtokes@gmail.com',
  'Kun László Ákos': 'laszloakoskun@gmail.com',
  'Pápai Ferenc': 'papaiferi05@gmail.com',
  'Pesti Benjámin Lóránt': 'benjaminpesti@gmail.com',
  'Pluzsik Mihály': 'pluzsikmisi@gmail.com',
  'Sütő Áron': 'sutoaron06@gmail.com',
  'Szabó Boglárka': 'szabo.8636.bogi@gmail.com',
  'Szabó Márton': 'bajci06@gmail.com',
  'Tihanyi Olivér': 'tihanyi.oliver@gmail.com',
  'Török Bence': 'torokbence2005@gmail.com',
  'Vass Benedek': 'vass.benedek@gmail.com',
  'Vigh Olivér': 'ov.oliver.vigh@gmail.com',
};

const instructorGroups = new Map<string, string[]>([
  [g1fInstructor, []],
]);

for (const { group, staff } of practicals) {
  for (const { name } of staff) {
    const groups = instructorGroups.get(name) ?? [];
    instructorGroups.set(name, [...groups, group]);
  }
}

const otherInstructors = [...instructorGroups]
  .filter(([name]) => !featuredInstructors.some(instructor => instructor.name === name))
  .sort(([first], [second]) => first.localeCompare(second, 'hu'));

function InstructorCard({
  name,
  role,
  portrait,
  groups = [],
  featured = false,
}: {
  name: string;
  role?: string;
  portrait?: string;
  groups?: string[];
  featured?: boolean;
}) {
  const email = instructorEmails[name];

  return (
    <li
      className={clsx(
        'relative overflow-hidden rounded-[.625rem] border bg-secondary-bg',
        featured ? 'border-accent-6' : 'flex min-h-18 items-stretch',
      )}
    >
      <div
        className={clsx(
          'relative grid place-items-center bg-accent-2',
          featured ? 'aspect-4/3 border-b border-accent-5' : 'w-14 shrink-0 border-r',
        )}
      >
        {portrait ? (
          <Image src={portrait} alt={`${name} portréja`} className='object-cover' fill unoptimized />
        ) : (
          <UserRound
            className={clsx('text-accent-8', featured ? 'size-1/3' : 'size-6')}
            strokeWidth={1.25}
            aria-hidden='true'
          />
        )}
      </div>
      <div className={featured ? 'p-3 sm:p-4' : 'min-w-0 flex-1 self-center py-2 pl-3'}>
        <h2 className={featured ? 'text-lg text-accent-12 sm:text-xl' : 'course-card-title text-sm'}>
          {name}
        </h2>
        {role && (
          <p className={featured ? 'mt-1 text-sm font-semibold text-accent-11' : 'course-card-meta'}>
            {role}
          </p>
        )}
        {groups.map(group => (
          <p key={group} className='course-card-meta'>{group} - demonstrátor</p>
        ))}
      </div>
      {email && (
        <a
          className={clsx(
            'grid size-11 shrink-0 place-items-center rounded-full border border-accent-5 bg-secondary-bg text-accent-11 hover:bg-accent-3',
            featured ? 'absolute top-2 right-2' : 'mx-2 self-center',
          )}
          href={`mailto:${email}`}
          aria-label={`E-mail írása: ${name}`}
          title='E-mail írása'
        >
          <Mail size={18} aria-hidden='true' />
        </a>
      )}
    </li>
  );
}

export default function InstructorsPage() {
  return (
    <div className='course-page'>
      <header className='mx-4 mb-6'>
        <h1 className='page-title'>Oktatók</h1>
        <p className='mt-2 text-secondary-fg'>Matematika G1 és G1F</p>
      </header>

      <div className='mx-4 mb-6'>
        <ul className='mx-auto grid max-w-xl grid-cols-2 gap-3' aria-label='Kiemelt oktatók'>
          {featuredInstructors.map(({ name, role, portrait }) => (
            <InstructorCard
              key={name}
              name={name}
              role={role}
              portrait={portrait}
              groups={instructorGroups.get(name)}
              featured
            />
          ))}
        </ul>
      </div>

      <hr className='mx-4 mb-6 border-t border-border' />

      <ul className='mx-4 mb-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3'>
        {otherInstructors.map(([name, groups]) => (
          <InstructorCard
            key={name}
            name={name}
            role={name === g1fInstructor ? 'Matematika G1F' : undefined}
            groups={groups}
          />
        ))}
      </ul>
    </div>
  );
}
