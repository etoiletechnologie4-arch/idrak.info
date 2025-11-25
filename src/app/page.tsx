import { getArticles } from '@/lib/data';
import ArticleCard from '@/components/ArticleCard';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function Home() {
  const articles = await getArticles();
  const sortedArticles = articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const featuredArticle = sortedArticles[0];
  const otherArticles = sortedArticles.slice(1, 7);

  const featuredImage = PlaceHolderImages.find(img => img.id === featuredArticle.imageId);

  return (
    <div className="space-y-12">
      {featuredArticle && featuredImage && (
        <section>
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border bg-card p-6 shadow-lg lg:grid-cols-2 lg:gap-12">
            <Link href={`/article/${featuredArticle.id}`} className="group relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={featuredImage.imageUrl}
                alt={featuredImage.description}
                data-ai-hint={featuredImage.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-col justify-center">
              <Badge variant="secondary" className="mb-2 w-fit">{featuredArticle.categorySlug}</Badge>
              <h1 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-4xl">
                <Link href={`/article/${featuredArticle.id}`} className="hover:text-primary/80 transition-colors">
                  {featuredArticle.title}
                </Link>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                {featuredArticle.content.substring(0, 150)}...
              </p>
              <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
                <span>{featuredArticle.author}</span>
                <span>{new Date(featuredArticle.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <Button asChild className="mt-6 w-fit" variant="default">
                <Link href={`/article/${featuredArticle.id}`}>
                  اقرأ المزيد <ArrowLeft className="ms-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section>
        <h2 className="font-headline text-3xl font-bold">آخر الأخبار</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
