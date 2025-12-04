import ArticleForm from '@/components/admin/ArticleForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function NewArticlePage() {
  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
        <div className='flex items-center gap-4'>
            <Link href="/admin">
                <ArrowRight className="h-6 w-6" />
            </Link>
            <h1 className="font-headline text-4xl font-bold">مقال جديد</h1>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>إنشاء مقال جديد</CardTitle>
        </CardHeader>
        <CardContent>
          <ArticleForm />
        </CardContent>
      </Card>
    </div>
  );
}
