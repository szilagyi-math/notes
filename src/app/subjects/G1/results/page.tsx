import { readFileSync } from 'node:fs';
import type { Metadata, NextPage } from 'next';
import Link from 'next/link';

const RESULTS_APP_URL =
  'https://script.google.com/macros/s/AKfycbykSY3Xf6MX-rN5oiUHEHTGG74TmyTgLp6x6FofGLGPvJl40my0MEAL-mxc5qvz3fFz/exec';

export const metadata: Metadata = {
  title: 'Eredmények | Matematika G1',
  description: 'Matematika G1 eredmények lekérdezése Neptun-kód alapján.',
};

const ResultsPage: NextPage = () => {
  const preview = process.env.G1_RESULTS_PREVIEW === '1';
  const previewHtml = preview
    ? readFileSync('google-apps-script/g1-results/Index.html', 'utf8')
    : undefined;

  return (
    <div className='course-page'>
      <div className='mx-4 mt-6'>
        <Link
          href='/subjects/G1'
          className='underline transition-colors duration-300 hover:text-accent-9'
        >
          ← Vissza a G1 tárgyoldalra
        </Link>
      </div>

      <h1 className='page-title mx-4'>G1 eredmények</h1>

      <div className='p-4'>
        <a
          href={RESULTS_APP_URL}
          target='_blank'
          rel='noreferrer'
          className='mb-3 inline-block text-sm font-semibold underline hover:text-accent-9'
        >
          Eredménylekérdező megnyitása külön lapon
        </a>
        {preview && (
          <p className='mb-3 text-sm text-secondary-fg'>
            Helyi előnézet. Az éles lekérdezés a fenti linken érhető el.
          </p>
        )}
        <iframe
          src={preview ? undefined : RESULTS_APP_URL}
          srcDoc={previewHtml}
          sandbox={preview ? 'allow-scripts' : undefined}
          title='G1 eredmények lekérdezése'
          className='block w-full min-h-[900px] border-0'
          referrerPolicy='no-referrer'
        />
      </div>
    </div>
  );
};

export default ResultsPage;
