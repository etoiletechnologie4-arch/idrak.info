import { getArticles, categories } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Newspaper, LayoutList, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ArticleDataTable from '@/components/admin/ArticleDataTable';
import Link from 'next/link';

export default async function AdminDashboard() {
  const articles = await getArticles();
  const totalArticles = articles.length;
  const totalCategories = categories.length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-4xl font-bold">لوحة التحكم</h1>
        <Button asChild>
          <Link href="/admin/articles/new">
            <PlusCircle className="me-2" />
            أضف مقال جديد
          </Link>
        </Button>
      </div>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مجموع المقالات</CardTitle>
            <Newspaper className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalArticles}</div>
            <p className="text-xs text-muted-foreground">مقالات منشورة في الموقع</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مجموع الأقسام</CardTitle>
            <LayoutList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCategories}</div>
            <p className="text-xs text-muted-foreground">قسم رئيسي في الموقع</p>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>إدارة المقالات</CardTitle>
          </CardHeader>
          <CardContent>
            <ArticleDataTable articles={articles} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
