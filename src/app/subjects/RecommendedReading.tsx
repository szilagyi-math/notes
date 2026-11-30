import type { Subject } from 'common/types';

type Reading = {
  title: string;
  details: string;
  href: string;
  linkLabel: string;
};

const reading: Record<Subject, Reading[]> = {
  G1: [
    {
      title: 'Thomas-féle kalkulus I. kötet',
      details: 'Typotex Kiadó',
      href: 'https://typotex.hu/konyvek/thomas-weir-hass-thomas-fele-kalkulus-1/',
      linkLabel: 'Kiadói oldal',
    },
    {
      title: 'Matematika feladatgyűjtemény I.',
      details: 'Babcsányi István, Gyurmánczi János, Szabó Lajos és Wettl Ferenc · Műegyetemi Kiadó, 2009',
      href: 'https://math.bme.hu/jegyzetek/075001_Babcsanyi_Matematikai_Feladatgyujtemeny_I..pdf',
      linkLabel: 'Megnyitás (PDF)',
    },
  ],
  G2: [
    {
      title: 'Thomas-féle kalkulus II. kötet',
      details: 'Typotex Kiadó',
      href: 'https://typotex.hu/konyvek/thomas-weir-hass-thomas-fele-kalkulus-2/',
      linkLabel: 'Kiadói oldal',
    },
    {
      title: 'Matematika feladatgyűjtemény II.',
      details: 'Babcsányi István, Gyurmánczi János, Wettl Ferenc és Zibolen Endre · Műegyetemi Kiadó, 2007',
      href: 'https://math.bme.hu/jegyzetek/075003_Babcsanyi_Matematika_Feladatgyujtemeny_II..pdf',
      linkLabel: 'Megnyitás (PDF)',
    },
  ],
  G3: [
    {
      title: 'Thomas-féle kalkulus III. kötet',
      details: 'Typotex Kiadó',
      href: 'https://typotex.hu/konyvek/thomas-weir-hass-thomas-fele-kalkulus-3/',
      linkLabel: 'Kiadói oldal',
    },
    {
      title: 'Matematika feladatgyűjtemény III.',
      details: 'Babcsányi István, Csank Lajos, Nagy Attila, Szép Gabriella és Zibolen Endre · Műegyetemi Kiadó, 2007',
      href: 'https://math.bme.hu/jegyzetek/075004_Babcsanyi_Matematika_Feladatgyujtemeny_III..pdf',
      linkLabel: 'Megnyitás (PDF)',
    },
  ],
};

export default function RecommendedReading({ subject }: { subject: Subject }) {
  return (
    <section className='mx-4 mb-6' aria-labelledby='recommended-reading'>
      <h2 className='text-xl mt-4 py-2 border-b-2' id='recommended-reading'>
        Ajánlott irodalom
      </h2>
      <ul className='mt-2 space-y-3'>
        {reading[subject].map(({ title, details, href, linkLabel }) => (
          <li key={title}>
            <span className='font-semibold'>{title}</span>
            <p className='course-card-meta'>{details}</p>
            <a
              aria-label={`${linkLabel} – ${title}`}
              className='text-sm font-semibold underline hover:text-accent-9'
              href={href}
            >
              {linkLabel}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
