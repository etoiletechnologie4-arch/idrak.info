import Link from 'next/link';
import Image from 'next/image';
import type { Article } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const image = PlaceHolderImages.find(img => img.id === article.imageId);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/article/${article.id}`} className="group relative block aspect-video w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <Badge variant="secondary" className="mb-2">{article.categorySlug}</Badge>
        <CardTitle className="font-headline text-lg leading-tight">
          <Link href={`/article/${article.id}`} className="hover:text-primary/80 transition-colors">
            {article.title}
          </Link>
        </CardTitle>
      </CardContent>
      <CardFooter className="p-4 pt-0 text-sm text-muted-foreground">
        <time dateTime={article.date}>
          {new Date(article.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}
        </time>
      </CardFooter>
    </Card>
  );
}
