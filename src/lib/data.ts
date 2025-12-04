import type { LucideIcon } from 'lucide-react';
import { Newspaper, Globe, Landmark, Briefcase, GraduationCap, Cpu, Library, PenSquare, Leaf, Sparkles, FileSearch, Building2 } from 'lucide-react';

export type Category = {
  name: string;
  slug: string;
  icon: LucideIcon;
  subCategories?: Category[];
};

export type Article = {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  categorySlug: string;
  imageId: string;
};

export const categories: Category[] = [
    {
        name: 'أخبار',
        slug: 'news',
        icon: Newspaper,
        subCategories: [
            { name: 'أخبار وطنية', slug: 'national', icon: Landmark },
            { name: 'أخبار إقليمية', slug: 'regional', icon: Building2 },
            { name: 'أخبار دولية', slug: 'international', icon: Globe },
        ]
    },
    { name: 'اقتصاد وأعمال', slug: 'economy-business', icon: Briefcase },
    { name: 'صحة وتعليم', slug: 'health-education', icon: GraduationCap },
    { name: 'تكنولوجيا وابتكار', slug: 'tech-innovation', icon: Cpu },
    { name: 'ثقافة ورياضة', slug: 'culture-sports', icon: Library },
    { name: 'تحاليل وآراء', slug: 'analysis-opinions', icon: PenSquare },
    { name: 'بيئة ومناخ', slug: 'environment-climate', icon: Leaf },
    { name: 'منوعات', slug: 'miscellaneous', icon: Sparkles },
    { name: 'تحقيقات', slug: 'investigations', icon: FileSearch },
];

export let articles: Article[] = [
  {
    id: '1',
    title: 'خطة طموحة لتطوير البنية التحتية في العاصمة',
    content: 'كشفت الحكومة عن خطة شاملة لتطوير البنية التحتية في العاصمة، تشمل تحديث شبكات الطرق والمواصلات العامة. يهدف المشروع إلى تحسين جودة الحياة للمواطنين وتسهيل حركة المرور. من المتوقع أن يستغرق المشروع خمس سنوات بتكلفة تقدر بمليارات الدولارات. يتضمن المشروع بناء جسور جديدة وتوسيع الطرق الحالية، بالإضافة إلى تطوير نظام المترو. كما ستركز الخطة على استخدام تقنيات ذكية لإدارة حركة المرور وتقليل الازدحام. وأكد المسؤولون أن هذا المشروع سيوفر الآلاف من فرص العمل ويعزز النمو الاقتصادي في المنطقة.',
    author: 'أحمد المصري',
    date: '2024-07-20T10:00:00Z',
    categorySlug: 'national',
    imageId: 'article-1',
  },
  {
    id: '2',
    title: 'مؤتمر دولي يبحث سبل التعاون الاقتصادي الإقليمي',
    content: 'انطلقت فعاليات المؤتمر الدولي للتعاون الاقتصادي الإقليمي بمشاركة وفود من عدة دول. يناقش المؤتمر سبل تعزيز التجارة البينية وتوحيد الجهود لمواجهة التحديات الاقتصادية العالمية. وأكد المشاركون على أهمية إزالة العوائق الجمركية وتسهيل حركة الاستثمارات. كما تم تسليط الضوء على ضرورة تطوير البنية التحتية اللوجستية لتعزيز التبادل التجاري. وشهد المؤتمر توقيع عدة اتفاقيات تهدف إلى تعزيز التعاون في مجالات الطاقة والتكنولوجيا والزراعة.',
    author: 'فاطمة الخليوي',
    date: '2024-07-19T14:30:00Z',
    categorySlug: 'regional',
    imageId: 'article-2',
  },
  {
    id: '3',
    title: 'توقعات بنمو قياسي في سوق التجارة الإلكترونية العالمي',
    content: 'أظهر تقرير حديث أن سوق التجارة الإلكترونية العالمي يتجه نحو تحقيق نمو قياسي خلال العام الحالي. يعود هذا النمو إلى تغير عادات المستهلكين وزيادة الاعتماد على التسوق عبر الإنترنت. ويتوقع الخبراء أن تستمر هذه الطفرة في السنوات القادمة، مدفوعة بالابتكارات التكنولوجية وتحسين خدمات الشحن والدفع. وتعتبر الأسواق الناشئة محركًا رئيسيًا لهذا النمو، حيث تشهد زيادة كبيرة في عدد المستخدمين الجدد للإنترنت.',
    author: 'علي الشهري',
    date: '2024-07-22T09:00:00Z',
    categorySlug: 'economy-business',
    imageId: 'article-3',
  },
  {
    id: '4',
    title: 'إطلاق منصة تعليمية جديدة لتعزيز المهارات الرقمية',
    content: 'أعلنت وزارة التعليم عن إطلاق منصة تعليمية جديدة تهدف إلى تعزيز المهارات الرقمية لدى الطلاب والمعلمين. تقدم المنصة دورات تدريبية متخصصة في مجالات البرمجة، وتحليل البيانات، والأمن السيبراني. ويأتي هذا في إطار استراتيجية وطنية لتطوير التعليم ومواكبة متطلبات سوق العمل. وأكدت الوزارة أن المنصة ستكون متاحة مجانًا للجميع، وستوفر شهادات معتمدة عند إتمام الدورات بنجاح.',
    author: 'سارة عبدالله',
    date: '2024-07-21T11:00:00Z',
    categorySlug: 'health-education',
    imageId: 'article-4',
  },
  {
    id: '5',
    title: 'شركة ناشئة تطور بطاريات تدوم ضعف المدة الحالية',
    content: 'نجحت شركة تكنولوجية ناشئة في تطوير جيل جديد من البطاريات يمكنها تشغيل الأجهزة الإلكترونية لمدة تصل إلى ضعف المدة الحالية. يعتمد هذا الابتكار على مواد جديدة وتقنية متطورة في تخزين الطاقة. ومن المتوقع أن يحدث هذا التطور ثورة في صناعة الهواتف الذكية والسيارات الكهربائية. وتعمل الشركة حاليًا على الحصول على براءات الاختراع اللازمة وبدء الإنتاج التجاري خلال العامين المقبلين.',
    author: 'خالد الغامدي',
    date: '2024-07-18T16:00:00Z',
    categorySlug: 'tech-innovation',
    imageId: 'article-5',
  },
  {
    id: '6',
    title: 'افتتاح متحف جديد يروي تاريخ الفن الحديث في المنطقة',
    content: 'تم افتتاح متحف جديد مخصص للفن الحديث، يضم مجموعة نادرة من الأعمال الفنية لفنانين محليين وعالميين. يهدف المتحف إلى أن يكون منارة ثقافية ومركزًا للحوار الفني. ويتميز المتحف بتصميمه المعماري الفريد الذي يجمع بين الأصالة والمعاصرة. وسيقدم المتحف برامج تعليمية وورش عمل للجمهور من جميع الأعمار، بهدف نشر الوعي الفني وتعزيز المواهب الشابة.',
    author: 'نورة القحطاني',
    date: '2024-07-17T18:00:00Z',
    categorySlug: 'culture-sports',
    imageId: 'article-6',
  },
  {
    id: '7',
    title: 'تقرير أممي يحذر من تسارع وتيرة التغير المناخي',
    content: 'حذر تقرير جديد صادر عن الأمم المتحدة من أن وتيرة التغير المناخي تتسارع بشكل خطير، مما يهدد بكوارث طبيعية غير مسبوقة. ودعا التقرير دول العالم إلى اتخاذ إجراءات فورية وحاسمة لخفض الانبعاثات الكربونية والتحول إلى الطاقة النظيفة. وأشار التقرير إلى أن ارتفاع درجات الحرارة يسبب ذوبان الجليد وارتفاع مستوى سطح البحر، مما يهدد المدن الساحلية والمجتمعات التي تعتمد على الزراعة.',
    author: 'محمد العمري',
    date: '2024-07-16T12:00:00Z',
    categorySlug: 'environment-climate',
    imageId: 'article-7',
  },
  {
    id: '8',
    title: 'مبادرة عالمية جديدة لمكافحة المعلومات المضللة',
    content: 'أعلنت مجموعة من المنظمات الإعلامية والتقنية عن إطلاق مبادرة عالمية جديدة لمكافحة انتشار المعلومات المضللة والأخبار الكاذبة. تهدف المبادرة إلى تطوير أدوات تقنية لتمييز المحتوى الموثوق وتعزيز التربية الإعلامية لدى الجمهور. وأكد القائمون على المبادرة أنها ستعمل بالتعاون مع الحكومات والمؤسسات التعليمية لتحقيق أهدافها.',
    author: 'جون دو',
    date: '2024-07-15T09:45:00Z',
    categorySlug: 'international',
    imageId: 'article-8',
  },
  {
    id: '9',
    title: 'تحليل: كيف سيغير الذكاء الاصطناعي مستقبل الوظائف؟',
    content: 'يناقش هذا التحليل التأثيرات العميقة للذكاء الاصطناعي على سوق العمل. بينما يثير البعض مخاوف من أن الذكاء الاصطناعي سيحل محل البشر في العديد من الوظائف، يرى آخرون أنه سيخلق فرصًا جديدة ويتطلب مهارات مختلفة. ويستعرض المقال آراء الخبراء حول كيفية التكيف مع هذا التحول الحتمي وأهمية إعادة التأهيل والتدريب المستمر.',
    author: 'خبراء اقتصاديون',
    date: '2024-07-14T11:30:00Z',
    categorySlug: 'analysis-opinions',
    imageId: 'article-9',
  },
  {
    id: '10',
    title: 'قصص نجاح ملهمة لرواد أعمال شباب',
    content: 'مجموعة من القصص الملهمة لشباب نجحوا في تحويل أفكارهم إلى مشاريع ناجحة على الرغم من التحديات. من التجارة الإلكترونية إلى التطبيقات المبتكرة، يشارك هؤلاء الرواد تجاربهم والدروس التي تعلموها في رحلتهم نحو النجاح.',
    author: 'مجلة "الفرص"',
    date: '2024-07-13T15:00:00Z',
    categorySlug: 'miscellaneous',
    imageId: 'article-10',
  },
   {
    id: '11',
    title: 'تحقيق استقصائي يكشف عن شبكة للاحتيال الرقمي',
    content: 'بعد أشهر من التحقيق، يكشف فريقنا عن تفاصيل شبكة منظمة للاحتيال الرقمي استهدفت المئات من الضحايا. يتناول التحقيق الأساليب التي استخدمتها الشبكة وكيفية حماية نفسك من الوقوع ضحية لمثل هذه العمليات.',
    author: 'وحدة التحقيقات',
    date: '2024-07-12T10:00:00Z',
    categorySlug: 'investigations',
    imageId: 'article-11',
  },
  {
    id: '12',
    title: 'مبادرات لتعزيز الصحة النفسية في أماكن العمل',
    content: 'تزايد الاهتمام بالصحة النفسية في بيئة العمل، حيث بدأت العديد من الشركات في تطبيق مبادرات تهدف إلى دعم الموظفين. تشمل هذه المبادرات توفير استشارات نفسية، وتنظيم ورش عمل حول إدارة الضغوط، وتشجيع ثقافة الحوار المفتوح حول الصحة النفسية.',
    author: 'هبة الشمري',
    date: '2024-07-11T13:20:00Z',
    categorySlug: 'health-education',
    imageId: 'article-12',
  },
];

export async function getArticles(categorySlug?: string): Promise<Article[]> {
    if (categorySlug) {
        if (categorySlug === 'news') {
            const newsCategories = categories.find(c => c.slug === 'news')?.subCategories?.map(sc => sc.slug) || [];
            return articles.filter(article => newsCategories.includes(article.categorySlug));
        }
        return articles.filter(article => article.categorySlug === categorySlug);
    }
    return articles;
}

export async function getArticleById(id: string): Promise<Article | undefined> {
    return articles.find(article => article.id === id);
}

export async function searchArticles(query: string): Promise<Article[]> {
    if (!query) return [];
    const lowerCaseQuery = query.toLowerCase();
    return articles.filter(article =>
        article.title.toLowerCase().includes(lowerCaseQuery) ||
        article.content.toLowerCase().includes(lowerCaseQuery) ||
        article.author.toLowerCase().includes(lowerCaseQuery)
    );
}

export function getCategoryBySlug(slug: string): Category | undefined {
    for (const category of categories) {
        if (category.slug === slug) {
            return category;
        }
        if (category.subCategories) {
            const subCategory = category.subCategories.find(sub => sub.slug === slug);
            if (subCategory) return subCategory;
        }
    }
    return undefined;
}

export async function addArticle(data: Omit<Article, 'id' | 'date' | 'imageId'>): Promise<Article> {
    const newId = (articles.length + 1).toString();
    const newArticle: Article = {
      ...data,
      id: newId,
      date: new Date().toISOString(),
      imageId: `article-${(Math.floor(Math.random() * 12) + 1)}`, // Assign a random existing image
    };
    articles.unshift(newArticle); // Add to the beginning of the array
    return newArticle;
}
