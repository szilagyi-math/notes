type MainNavItem = {
  label: string;
  href: string;
  prefetch?: boolean;
};

const items: Array<MainNavItem> = [
  { label: 'Kezdőlap', href: '/', prefetch: true },
  { label: 'Oktatók', href: '/instructors' },
  { label: 'Letöltések', href: '/downloads', prefetch: true },
];

export default items;
