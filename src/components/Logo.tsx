import Link from 'next/link';
import { Newspaper } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
      <Newspaper className="h-6 w-6" />
      <span>Al-Akhbar</span>
    </Link>
  );
}
