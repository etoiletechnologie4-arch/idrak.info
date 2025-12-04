import Link from 'next/link';
import Image from 'next/image';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-bold">
      <Image 
        src="/logo.png"   // ← غيّر اسم الصورة هنا
        alt="Logo"
        width={40}
        height={40}
        className="h-8 w-8"
      />
      <span>Idrak</span>  {/* يمكن تغيير النص أو حذفه */}
    </Link>
  );
}
