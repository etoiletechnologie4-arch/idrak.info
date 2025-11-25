'use client';

import { useState, useTransition } from 'react';
import { summarizeArticle } from '@/ai/flows/summarize-article';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export default function ArticleSummary({ content }: { content: string }) {
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [isLoading, startTransition] = useTransition();

  const handleSummarize = () => {
    setError('');
    setSummary('');
    startTransition(async () => {
      try {
        const result = await summarizeArticle({ articleContent: content });
        if (result.summary) {
          setSummary(result.summary);
        } else {
          setError('لم يتمكن الذكاء الاصطناعي من تلخيص هذا المقال.');
        }
      } catch (e) {
        setError('حدث خطأ أثناء محاولة تلخيص المقال.');
        console.error(e);
      }
    });
  };

  return (
    <div className="space-y-4">
      <Button onClick={handleSummarize} disabled={isLoading} size="lg">
        {isLoading ? (
          <>
            <Loader2 className="ms-2 h-5 w-5 animate-spin" />
            جاري التلخيص...
          </>
        ) : (
          <>
            <Wand2 className="ms-2 h-5 w-5" />
            تلخيص بالذكاء الاصطناعي
          </>
        )}
      </Button>
      {error && (
        <Alert variant="destructive">
          <AlertTitle>خطأ</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {summary && (
        <Card className="bg-background/70">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-xl">
              <Wand2 className="h-6 w-6 text-primary" />
              ملخص المقال
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed">{summary}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
