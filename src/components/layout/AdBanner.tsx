import Link from 'next/link';

export default function AdBanner() {
  return (
    <div className="bg-muted text-center text-sm text-muted-foreground p-2">
      <Link href="#" className="hover:underline">
        مساحة إعلانية - اضغط هنا لمعرفة المزيد
      </Link>
    </div>
  );
}
