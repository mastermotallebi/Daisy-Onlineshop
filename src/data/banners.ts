import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_daisy_boutique_1796559219932.jpg';
import leatherToteImg from '../assets/images/product_designer_tote_bag_1796559219475.jpg';
import nichePerfumeImg from '../assets/images/product_niche_perfume_1796559220007.jpg';
import skincareDuoImg from '../assets/images/product_skincare_serum_set_1796559220763.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_fashion_1796559222018.jpg';
import italianSneakersImg from '../assets/images/product_luxury_sneakers_1796559221634.jpg';
import sunglassesSvg from '../assets/images/product_sunglasses_acetate.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-global-shopping',
    eyebrow: 'ثبت سفارش از ۹ کشور معتبر جهان',
    title: 'دسترسی مستقیم به برندهای بین‌المللی',
    subtitle:
      'سفارش آنلاین مد، کیف و کفش، عطر و مراقبت پوست از ترکیه، ایتالیا، اسپانیا، آلمان، کانادا، آمریکا، دبی، اتریش و انگلیس',
    ctaLabel: 'مشاهده کیف منتخب ایتالیا',
    targetProductId: 'daisy-leather-tote',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#4d3252] via-[#6b4871] to-[#9a72a0]',
  },
  {
    id: 'slide-europe-fashion',
    eyebrow: 'کلکسیون فصلی اروپا و ترکیه',
    title: 'پوشاک و استایل از اسپانیا و ایتالیا',
    subtitle:
      'ترنچ‌کت‌های کلاسیک، بافت‌های کشمیر و کتانی‌های چرم و جیر منتخب از فروشگاه‌های معتبر اروپایی',
    ctaLabel: 'بررسی پوشاک و مد روز',
    targetCategory: 'apparel',
    image: trenchCoatImg,
    gradientBg: 'from-[#533658] via-[#74517a] to-[#5d3f62]',
  },
  {
    id: 'slide-beauty-fragrance',
    eyebrow: 'زیبایی و عطر از دبی، آلمان و آمریکا',
    title: 'رایحه‌های نیش و مراقبت تخصصی پوست',
    subtitle:
      'انتخاب ادوپرفیوم‌ها، سرم‌های درمانی و ست‌های آرایشی پرطرفدار با نمایش شفاف مشخصات و حجم‌ها',
    ctaLabel: 'مشاهده عطر و ادکلن',
    targetCategory: 'perfume',
    image: nichePerfumeImg,
    gradientBg: 'from-[#58395e] via-[#7f5986] to-[#634269]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-bags-shoes',
    tag: 'ایتالیا و انگلیس',
    title: 'کیف و کفش برند',
    subtitle: 'چرم دست‌دوز و کتانی مینیمال',
    categoryId: 'bags-shoes',
    image: italianSneakersImg,
    surfaceGradient: 'from-[#5d3f62] via-[#76527c] to-[#9b74a1]',
  },
  {
    id: 'quad-apparel',
    tag: 'اسپانیا و ترکیه',
    title: 'پوشاک و استایل فصل',
    subtitle: 'ترنچ‌کت و بافت کشمیر',
    categoryId: 'apparel',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#65446b] via-[#805b86] to-[#a27ca8]',
  },
  {
    id: 'quad-skincare',
    tag: 'آلمان، کانادا و آمریکا',
    title: 'پوست و زیبایی',
    subtitle: 'سرم‌های تخصصی و آرایشی',
    categoryId: 'beauty-skincare',
    image: skincareDuoImg,
    surfaceGradient: 'from-[#573a5c] via-[#6e4b73] to-[#8f6895]',
  },
  {
    id: 'quad-accessories',
    tag: 'ایتالیا و اتریش',
    title: 'اکسسوری و عینک',
    subtitle: 'عینک آفتابی، شال و ساعت',
    categoryId: 'accessories',
    image: sunglassesSvg,
    surfaceGradient: 'from-[#634168] via-[#815a87] to-[#a67eab]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-zara', name: 'ZARA', subtitle: 'سفارش از اسپانیا و ترکیه' },
  { id: 'b-massimo', name: 'Massimo Dutti', subtitle: 'پوشاک کلاسیک اروپا' },
  { id: 'b-sephora', name: 'SEPHORA', subtitle: 'آرایشی و پوست از آمریکا و کانادا' },
  { id: 'b-maxmara', name: 'Max Mara', subtitle: 'کالکشن مد ایتالیا' },
  { id: 'b-selfridges', name: 'SELFRIDGES', subtitle: 'دپارتمان‌استور لوکس انگلیس' },
  { id: 'b-douglas', name: 'DOUGLAS', subtitle: 'عطر و زیبایی از آلمان و اتریش' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-mango', name: 'MANGO', subtitle: 'ترندهای مد از اسپانیا و ترکیه' },
  { id: 'b-coach', name: 'COACH', subtitle: 'کیف و اکسسوری چرمی آمریکا' },
  { id: 'b-cos', name: 'COS', subtitle: 'طراحی مینیمال از انگلیس و اروپا' },
  { id: 'b-dior', name: 'Dior Beauty', subtitle: 'عطر و آرایشی از دبی و اروپا' },
  { id: 'b-zalando', name: 'Zalando', subtitle: 'فروشگاه مد آلمان و اتریش' },
  { id: 'b-nordstrom', name: 'NORDSTROM', subtitle: 'برندهای منتخب آمریکا و کانادا' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bags',
    title: 'کیف‌های چرمی و کفش‌های برند اروپا',
    subtitle: 'انتخاب مدل، رنگ و سایز دقیق از بوتیک‌های ایتالیا و انگلیس',
    categoryId: 'bags-shoes',
    image: leatherToteImg,
  },
  {
    id: 'spot-perfume',
    title: 'عطرهای دیزاینر و محصولات مراقبت پوست',
    subtitle: 'سفارش آنلاین از فروشگاه‌های معتبر دبی، آلمان و کانادا',
    categoryId: 'perfume',
    image: nichePerfumeImg,
  },
];
