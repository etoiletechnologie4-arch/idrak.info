import { searchArticles } from '@/lib/data';
import ArticleCard from '@/components/ArticleCard';
import { Search } from 'lucide-react';

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || '';
  const articles = await searchArticles(query);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b pb-4">
        <Search className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-4xl font-bold">
          {query ? `نتائج البحث عن: "${query}"` : 'البحث في الأخبار'}
        </h1>
      </div>
      
      {query ? (
        articles.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-lg text-muted-foreground">لم يتم العثور على نتائج. حاول البحث بكلمات أخرى.</p>
          </div>
        )
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-lg text-muted-foreground">الرجاء إدخال مصطلح للبحث عنه في الشريط العلوي.</p>
        </div>
      )}
    </div>
  );
}
