import type { Subject } from 'common/types';

type Reading = {
  title: string;
  details: string;
  pdf: string;
};

const downloadUrl = 'https://github.com/szilagyi-math/notes/releases/download/recommended-reading-v1';

const reading: Record<Subject, Reading[]> = {
  G1: [
    {
      title: 'Thomas-féle kalkulus I. kötet',
      details: 'Typotex Kiadó',
      pdf: 'thomas-fele-kalkulus-i.pdf',
    },
    {
      title: 'Matematika feladatgyűjtemény I.',
      details: 'Babcsányi István, Gyurmánczi János, Szabó Lajos és Wettl Ferenc · Műegyetemi Kiadó, 2009',
      pdf: 'matematika-feladatgyujtemeny-i.pdf',
    },
  ],
  G2: [
    {
      title: 'Thomas-féle kalkulus II. kötet',
      details: 'Typotex Kiadó',
      pdf: 'thomas-fele-kalkulus-ii.pdf',
    },
    {
      title: 'Matematika feladatgyűjtemény II.',
      details: 'Babcsányi István, Gyurmánczi János, Wettl Ferenc és Zibolen Endre · Műegyetemi Kiadó, 2007',
      pdf: 'matematika-feladatgyujtemeny-ii.pdf',
    },
  ],
  G3: [
    {
      title: 'Thomas-féle kalkulus III. kötet',
      details: 'Typotex Kiadó',
      pdf: 'thomas-fele-kalkulus-iii.pdf',
    },
    {
      title: 'Matematika feladatgyűjtemény III.',
      details: 'Babcsányi István, Csank Lajos, Nagy Attila, Szép Gabriella és Zibolen Endre · Műegyetemi Kiadó, 2007',
      pdf: 'matematika-feladatgyujtemeny-iii.pdf',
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
        {reading[subject].map(({ title, details, pdf }) => (
          <li key={title}>
            <span className='font-semibold'>{title}</span>
            <p className='course-card-meta'>{details}</p>
            <a
              aria-label={`${title} letöltése (PDF)`}
              className='text-sm font-semibold underline hover:text-accent-9'
              href={`${downloadUrl}/${pdf}`}
            >
              Letöltés (PDF)
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
