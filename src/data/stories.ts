import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'globe'
  | 'bag'
  | 'sparkles'
  | 'coat'
  | 'perfume'
  | 'shoes'
  | 'glasses'
  | 'plane';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-italy',
    title: 'خرید از ایتالیا',
    icon: 'bag',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کیف‌های چرمی منتخب بوتیک‌های میلان',
        caption: 'طراحی ساختاریافته با چرم دانه‌دار، یراق طلایی و دو سایز کاربردی روزمره و رسمی.',
        accentLabel: 'سفارش ایتالیا',
        targetProductId: 'daisy-leather-tote',
        gradientClass: 'from-[#5d3f62] via-[#7c5682] to-[#5d3f62]',
      },
      {
        id: 'st-1-2',
        headline: 'کتانی‌های چرم و جیر استایل کژوال',
        caption: 'سایزبندی استاندارد اروپایی با کفی راحت و رنگ‌بندی کرم و بژ.',
        accentLabel: 'کیف و کفش برند',
        targetProductId: 'daisy-italian-sneakers',
        gradientClass: 'from-[#65446b] via-[#88608f] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-dubai-uk',
    title: 'عطر دبی و انگلیس',
    icon: 'perfume',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'رایحه‌های گلی و عنبری چهارفصل',
        caption: 'سفارش عطرهای دیزاینر و نیش در حجم‌های ۵۰ و ۱۰۰ میلی‌لیتر از فروشگاه‌های دبی و لندن.',
        accentLabel: 'عطر و ادکلن',
        targetProductId: 'daisy-amber-parfum',
        gradientClass: 'from-[#5a3c60] via-[#845b8b] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-spain',
    title: 'مد اسپانیا',
    icon: 'coat',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ترنچ‌کت کلاسیک Madrid Sand',
        caption: 'انتخاب دقیق سایز S تا L از کلکسیون فصلی فروشگاه‌های اسپانیا.',
        accentLabel: 'پوشاک و مد روز',
        targetProductId: 'daisy-trench-coat',
        gradientClass: 'from-[#614266] via-[#815c87] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-germany-ca',
    title: 'پوست آلمان و کانادا',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'روتین تخصصی روشن‌کننده و آبرسان',
        caption: 'سرم ویتامین C و کرم سرامیکی منتخب از داروخانه‌ها و فروشگاه‌های آلمان و کانادا.',
        accentLabel: 'آرایشی و مراقبت پوست',
        targetProductId: 'daisy-skincare-duo',
        gradientClass: 'from-[#583b5d] via-[#795380] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-turkey',
    title: 'ترندهای ترکیه',
    icon: 'plane',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بافت‌های لطیف کشمیر و مرینوس',
        caption: 'سفارش سریع از فروشگاه‌های معتبر ترکیه با نمایش دقیق رنگ و سایز.',
        accentLabel: 'سفارش ترکیه',
        targetProductId: 'daisy-cashmere-knit',
        gradientClass: 'from-[#64446a] via-[#8c6493] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-usa',
    title: 'آرایشی آمریکا',
    icon: 'glasses',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست رژ لب مخملی و رژگونه روزمره',
        caption: 'شیدهای محبوب رز چوبی و یاسی ملایم از فروشگاه‌های آرایشی آمریکا.',
        accentLabel: 'سفارش آمریکا',
        targetProductId: 'daisy-velvet-lip-duo',
        gradientClass: 'from-[#664164] via-[#8a5784] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-austria',
    title: 'اکسسوری اتریش',
    icon: 'shoes',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ساعت مچی کلاسیک Vienna Rose',
        caption: 'طراحی مینیمال با قاب ۳۴ میلی‌متری رزگلد و بند چرم طبیعی.',
        accentLabel: 'سفارش اتریش',
        targetProductId: 'daisy-dress-watch',
        gradientClass: 'from-[#5c3e61] via-[#7f5986] to-[#5d3f62]',
      },
    ],
  },
  {
    id: 'story-global',
    title: 'پوشش ۹ کشور',
    icon: 'globe',
    slides: [
      {
        id: 'st-8-1',
        headline: 'از استانبول و دبی تا میلان و تورنتو',
        caption: 'دسترسی متمرکز به برندهای بین‌المللی با اسکارف‌ها، عینک‌ها و کالاهای خاص.',
        accentLabel: 'دیزی آنلاین شاپ',
        targetProductId: 'daisy-silk-foulard',
        gradientClass: 'from-[#5d3f62] via-[#875f8e] to-[#5d3f62]',
      },
    ],
  },
];
