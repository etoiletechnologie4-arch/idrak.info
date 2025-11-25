import { getArticles, getCategoryBySlug } from '@/lib/data';
import ArticleCard from '@/components/ArticleCard';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) {
    notFound();
  }

  const articles = await getArticles(params.slug);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b pb-4">
        <category.icon className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-4xl font-bold">{category.name}</h1>
      </div>
      
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-lg text-muted-foreground">لا توجد مقالات في هذا القسم حاليًا.</p>
        </div>
      )}
    </div>
  );
}
