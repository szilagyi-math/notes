import Link from 'next/link';

import type { Metadata } from 'next';

const subjectName = 'Matematika G1F';
const subjectCode = 'BMETE94BG11';
const pdfDirectory = '/static/G1F';

const workbooks = [
  { title: 'Analitikus geometria', file: '01_Analitikus_geometria' },
  {
    title: 'Sorozatok, függvényhatárérték és folytonosság',
    file: '02_Sorozatok_es_fuggvenyek',
  },
  { title: 'Komplex számok', file: '03_Komplex_szamok' },
  { title: 'Függvényvizsgálat', file: '04_Fuggvenyvizsgalat' },
  { title: 'Differenciálási technikák', file: '05_Differencialasi_technikak' },
  { title: 'Szöveges feladatok', file: '06_Szoveges_feladatok' },
  { title: 'Integrálás I.', file: '07_Integralas_I' },
  { title: 'Integrálás II.', file: '08_Integralas_II' },
];

const pdfLinkClass = 'font-semibold underline hover:text-accent-9';

export const metadata: Metadata = {
  title: `${subjectName} - Tantárgyak | Szilágyi Brigitta Weboldala`,
  description: 'A Matematika G1F gyakorlófüzetei és megoldásfüzetei PDF-ben.',
  keywords: [subjectName, subjectCode],
};

export default function G1FPage() {
  return (
    <div className='course-page'>
      <nav className='notes-trail mx-4' aria-label='Tantárgy navigáció'>
        <Link href='/subjects'>Tantárgyak</Link>
      </nav>
      <header className='mx-4 mb-5'>
        <h1 className='page-title'>{subjectName}</h1>
        <p className='course-card-meta'>{subjectCode}</p>
      </header>

      <section className='mx-4 mb-6' aria-labelledby='workbooks'>
        <h2 className='text-xl' id='workbooks'>
          Gyakorlófüzetek és megoldások
        </h2>
        <ul className='course-grid'>
          {workbooks.map(({ title, file }) => (
            <li className='course-card flex-col' key={file}>
              <h3 className='course-card-title'>{title}</h3>
              <div className='flex flex-wrap gap-x-4 gap-y-2 text-sm'>
                <a
                  aria-label={`${title} – Gyakorlófüzet (PDF)`}
                  className={pdfLinkClass}
                  href={`${pdfDirectory}/${file}.pdf`}
                >
                  Gyakorlófüzet (PDF)
                </a>
                <a
                  aria-label={`${title} – Megoldásfüzet (PDF)`}
                  className={pdfLinkClass}
                  href={`${pdfDirectory}/${file}_megoldasok.pdf`}
                >
                  Megoldásfüzet (PDF)
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
