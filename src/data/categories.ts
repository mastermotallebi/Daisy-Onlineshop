export type CategoryId =
  | 'all'
  | 'apparel'
  | 'bags-shoes'
  | 'beauty-skincare'
  | 'perfume'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب بین‌المللی در فروشگاه نمونه دیزی آنلاین شاپ',
  },
  {
    id: 'apparel',
    title: 'پوشاک و مد روز',
    shortTitle: 'پوشاک',
    description: 'پالتو، بافت کشمیر و استایل‌های منتخب از فروشگاه‌های ترکیه، اسپانیا و ایتالیا',
  },
  {
    id: 'bags-shoes',
    title: 'کیف و کفش برند',
    shortTitle: 'کیف و کفش',
    description: 'کیف‌های چرمی و کتانی‌های منتخب از برندهای اروپا، انگلیس و آمریکا',
  },
  {
    id: 'beauty-skincare',
    title: 'آرایشی و مراقبت پوست',
    shortTitle: 'پوست و زیبایی',
    description: 'سرم‌های درمانی، کرم‌های مراقبتی و لوازم آرایشی از آلمان، کانادا و آمریکا',
  },
  {
    id: 'perfume',
    title: 'عطر و ادکلن',
    shortTitle: 'عطر',
    description: 'ادوپرفیوم‌ها و رایحه‌های منتخب از بوتیک‌های دبی، انگلیس و ایتالیا',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و عینک',
    shortTitle: 'اکسسوری',
    description: 'عینک آفتابی، شال ابریشمی و ساعت‌های کلاسیک از ایتالیا و اتریش',
  },
];
