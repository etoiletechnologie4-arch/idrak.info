'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { categories, addArticle } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const articleSchema = z.object({
  title: z.string().min(5, 'العنوان يجب أن يكون 5 أحرف على الأقل').max(100, 'العنوان يجب أن يكون أقل من 100 حرف'),
  content: z.string().min(50, 'المحتوى يجب أن يكون 50 حرفًا على الأقل'),
  author: z.string().min(3, 'اسم الكاتب يجب أن يكون 3 أحرف على الأقل'),
  categorySlug: z.string({ required_error: 'الرجاء اختيار قسم' }),
  imageId: z.string({ required_error: 'الرجاء اختيار صورة' }),
});

type ArticleFormValues = z.infer<typeof articleSchema>;

export default function ArticleForm() {
  const { toast } = useToast();
  const router = useRouter();
  
  const form = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: '',
      content: '',
      author: 'فريق التحرير',
    },
  });

  async function onSubmit(data: ArticleFormValues) {
    try {
      await addArticle(data);
      toast({
        title: "تم حفظ المقال بنجاح!",
        description: `تم إنشاء المقال "${data.title}".`,
      });
      // Redirect to the admin page after a short delay to allow data to refresh
      router.push('/admin');
      router.refresh(); // This will re-fetch data on the server
    } catch (error) {
       toast({
        variant: "destructive",
        title: "حدث خطأ!",
        description: "لم يتم حفظ المقال. الرجاء المحاولة مرة أخرى.",
      });
    }
  }

  // Flatten categories for the select dropdown
  const flattenedCategories = categories.flatMap(cat => 
    cat.subCategories ? cat.subCategories : cat
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>العنوان</FormLabel>
              <FormControl>
                <Input placeholder="عنوان المقال..." {...field} />
              </FormControl>
              <FormDescription>
                هذا هو العنوان الرئيسي الذي سيظهر في الموقع.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="categorySlug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>القسم</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر قسمًا للمقال..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {flattenedCategories.map(cat => (
                    <SelectItem key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                اختر القسم المناسب لهذا المقال.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="imageId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>صورة المقال</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر صورة للمقال..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {PlaceHolderImages.map(image => (
                    <SelectItem key={image.id} value={image.id}>
                      <div className="flex items-center gap-4">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-md object-cover"
                        />
                        <span>{image.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                اختر الصورة التي ستمثل هذا المقال.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>المحتوى</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="اكتب محتوى المقال هنا..."
                  className="min-h-[200px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="author"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الكاتب</FormLabel>
              <FormControl>
                <Input placeholder="اسم كاتب المقال..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.push('/admin')}>
                إلغاء
            </Button>
            <Button type="submit">حفظ المقال</Button>
        </div>
      </form>
    </Form>
  );
}
