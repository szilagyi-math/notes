import Link from 'next/link';
import { Download } from 'lucide-react';

import type { Metadata } from 'next';

const subjectName = 'Matematika G1F';
const subjectCode = 'BMETE94BG11';
const subjectInfoUrl = `https://eduinfo.bme.hu/subjects/${subjectCode}?lang=hu`;
const pdfDirectory = '/static/G1F';

const classMaterials = [
  { title: 'Komplex számok', file: '01_Komplex_szamok.pdf' },
  { title: 'Valós számsorozatok', file: '02_Valos_szamsorozatok.pdf' },
  { title: 'Nevezetes határértékek', file: '03_Nevezetes_hatarertekek.pdf' },
  { title: 'Elemi függvények', file: '04_Elemi_fuggvenyek.pdf' },
  { title: 'Határérték és folytonosság', file: '05_Hatarertek_es_folytonossag.pdf' },
  { title: 'Differenciálszámítás', file: '06_Differencialszamitas.pdf' },
];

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

const linkClass = 'underline transition-colors duration-300 hover:text-accent-9 font-semibold';

export const metadata: Metadata = {
  title: `${subjectName} - Tantárgyak | Szilágyi Brigitta Weboldala`,
  description: 'A Matematika G1F órai anyagai, gyakorlófüzetei és megoldásfüzetei PDF-ben.',
  keywords: [subjectName, subjectCode],
};

export default function G1FPage() {
  return (
    <div className='course-page'>
      <nav
        className='notes-trail mx-4'
        aria-label='Tantárgy navigáció'
      >
        <Link href='/'>Kezdőlap</Link>
      </nav>
      <header className='mx-4 mb-5'>
        <h1 className='page-title'>{subjectName}</h1>
        <p className='course-card-meta'>{subjectCode}</p>
        <dl className='mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm'>
          <div>
            <dt className='inline'>Kreditérték </dt>
            <dd className='inline font-semibold'>3</dd>
          </div>
          <div>
            <dt className='inline'>
              Heti óraszám (előadás / gyakorlat / labor){' '}
            </dt>
            <dd className='inline font-semibold'>2 / 0 / 0</dd>
          </div>
        </dl>
        <a
          className={`mt-3 inline-block text-sm ${linkClass}`}
          href={subjectInfoUrl}
        >
          Hivatalos tantárgyadatlap (BME)
        </a>
      </header>

      <section
        className='mx-4 mb-6'
        aria-labelledby='class-materials'
      >
        <h2 className='text-xl' id='class-materials'>
          Órai anyagok
        </h2>
        <ul className='course-grid'>
          {classMaterials.map(({ title, file }) => (
            <li key={file}>
              <a
                className='course-card'
                href={`${pdfDirectory}/class-materials/${file}`}
              >
                <div>
                  <span className='course-card-title'>{title}</span>
                  <span className='course-card-meta'>PDF</span>
                </div>
                <Download size={18} aria-hidden='true' />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby='workbooks'>
        <h2
          className='mx-4 text-xl mt-4 py-2 border-b-2'
          id='workbooks'
        >
          Gyakorlófüzetek és megoldások
        </h2>
        <ul className='grid gap-3 p-4'>
          {workbooks.map(({ title, file }) => (
            <li
              className='practice-card'
              key={file}
            >
              <h3 className='mb-2 font-semibold'>{title}</h3>
              <div className='practice-links'>
                <a
                  aria-label={`${title} – Gyakorlófüzet (PDF)`}
                  className={linkClass}
                  href={`${pdfDirectory}/${file}.pdf`}
                  target='_blank'
                  rel='noreferrer'
                >
                  Gyakorlófüzet (PDF)
                </a>
                <a
                  aria-label={`${title} – Megoldásfüzet (PDF)`}
                  className={linkClass}
                  href={`${pdfDirectory}/${file}_megoldasok.pdf`}
                  target='_blank'
                  rel='noreferrer'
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
