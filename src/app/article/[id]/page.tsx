import { getArticleById, getCategoryBySlug } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ArticleSummary from '@/components/ArticleSummary';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Calendar, User } from 'lucide-react';

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const article = await getArticleById(params.id);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === article.imageId);
  const category = getCategoryBySlug(article.categorySlug);

  const formattedDate = new Date(article.date).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <article className="mx-auto max-w-4xl rounded-xl bg-card p-4 sm:p-6 lg:p-8">
      <div className="mb-4">
        {category && (
          <Link href={`/category/${category.slug}`}>
            <Badge variant="default" className="text-sm font-semibold">{category.name}</Badge>
          </Link>
        )}
      </div>

      <h1 className="font-headline text-3xl font-bold leading-tight tracking-tighter md:text-4xl lg:text-5xl">
        {article.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span>{article.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <time dateTime={article.date}>{formattedDate}</time>
        </div>
      </div>

      {image && (
        <div className="relative my-6 aspect-video w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}
      
      <div className="prose prose-lg max-w-none space-y-4 text-lg leading-relaxed rtl">
        {article.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12 border-t pt-8">
        <ArticleSummary content={article.content} />
      </div>
    </article>
  );
}
