import heroBoutiqueImg from '../assets/images/hero_daisy_boutique_1796559219932.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_fashion_1796559222018.jpg';
import skincareDuoImg from '../assets/images/product_skincare_serum_set_1796559220763.jpg';
import nichePerfumeImg from '../assets/images/product_niche_perfume_1796559220007.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-global-sizing',
    title: 'راهنمای تطبیق سایز پوشاک و کفش هنگام سفارش از برندهای اروپا و آمریکا',
    excerpt:
      'چطور جدول سایزبندی برندهای اسپانیا، ایتالیا، ترکیه و آمریکا را پیش از ثبت سفارش بین‌المللی دقیق بررسی کنیم؟',
    content: [
      'برندهای مختلف در کشورهای اروپایی و آمریکایی از استانداردهای سایزبندی متفاوتی (EU، UK و US) استفاده می‌کنند؛ به همین دلیل بررسی سانتی‌متر دقیق سینه، کمر یا طول پا پیش از ثبت سفارش اهمیت زیادی دارد.',
      'در سفارش کفش از برندهای ایتالیایی یا اسپانیایی معمولاً سایز EU مبنا قرار می‌گیرد، اما در فروشگاه‌های آمریکا و انگلیس باید جدول تبدیل US یا UK را با طول کفی بر حسب میلی‌متر تطبیق داد.',
      'همچنین توجه به جنس پارچه و برش لباس (Regular، Oversized یا Slim Fit) در توضیحات فروشگاه مبدأ کمک می‌کند انتخابی مطمئن‌تر و متناسب با استایل دلخواه خود داشته باشید.',
    ],
    author: 'تحریریه دیزی آنلاین شاپ',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroBoutiqueImg,
    featured: true,
  },
  {
    id: 'art-skincare-storage',
    title: 'نکات انتخاب و نگهداری سرم‌های پوستی و کرم‌های مراقبتی وارداتی',
    excerpt: 'شناخت نماد PAO روی بسته‌بندی و نحوه نگهداری صحیح سرم‌های ویتامین C و آبرسان‌ها.',
    content: [
      'روی اغلب محصولات مراقبت پوستی اروپا و آمریکای شمالی، نماد یک ظرف باز با عدد ماه (مانند 6M یا 12M) درج شده که نشان‌دهنده مدت زمان مناسب مصرف پس از باز کردن درب محصول است.',
      'سرم‌های حساس به نور و اکسیژن بهتر است دور از تابش مستقیم آفتاب، در جای خنک و با درب کاملاً بسته نگهداری شوند تا کیفیت بافت و کارایی آن‌ها حفظ شود.',
    ],
    author: 'بخش زیبایی دیزی',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: skincareDuoImg,
  },
  {
    id: 'art-fragrance-notes',
    title: 'تفاوت Eau de Parfum و Eau de Toilette در انتخاب عطر از فروشگاه‌های خارجی',
    excerpt: 'بررسی غلظت اسانس، ماندگاری و نحوه نگهداری شیشه عطر برای حفظ کیفیت رایحه.',
    content: [
      'عطرها بر اساس درصد اسانس معطر به دسته‌های مختلفی تقسیم می‌شوند؛ نسخه Eau de Parfum معمولاً غلظت بالاتری نسبت به Eau de Toilette دارد و رایحه گرم‌تر و ماندگارتری ارائه می‌دهد.',
      'برای نگهداری بهتر عطرها، قرار دادن شیشه درون جعبه یا محیطی دور از رطوبت حمام و نور مستقیم کمک می‌کند نت‌های بالایی و میانی رایحه تغییر نکنند.',
    ],
    author: 'تحریریه دیزی آنلاین شاپ',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: nichePerfumeImg,
  },
  {
    id: 'art-capsule-wardrobe',
    title: 'چیدمان کمد کپسولی با ترنچ‌کت و کیف چرمی کلاسیک',
    excerpt: 'چرا رنگ‌های خنثی شنی، عاجی و یاسی دودی پایه ماندگاری برای خرید هوشمندانه مد هستند؟',
    content: [
      'انتخاب قطعات پایه مانند ترنچ‌کت گاباردین شنی و کیف چرمی ساختاریافته، امکان ست کردن سریع با لباس‌های روزمره و رسمی را در تمام فصول میانی سال فراهم می‌کند.',
    ],
    author: 'تحریریه دیزی آنلاین شاپ',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: trenchCoatImg,
  },
];
