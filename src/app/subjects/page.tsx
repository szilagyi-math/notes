import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kezdőlap | Szilágyi Brigitta weboldala',
  alternates: { canonical: '/' },
};

export default function SubjectsRedirect() {
  return (
    <>
      <meta httpEquiv='refresh' content='0; url=/' />
      <Link className='underline' href='/'>Tovább a kezdőlapra</Link>
    </>
  );
}
