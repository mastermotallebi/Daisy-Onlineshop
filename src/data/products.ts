import type { CategoryId } from './categories';

import leatherToteImg from '../assets/images/product_designer_tote_bag_1796559219475.jpg';
import nichePerfumeImg from '../assets/images/product_niche_perfume_1796559220007.jpg';
import skincareDuoImg from '../assets/images/product_skincare_serum_set_1796559220763.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_fashion_1796559222018.jpg';
import italianSneakersImg from '../assets/images/product_luxury_sneakers_1796559221634.jpg';
import sunglassesSvg from '../assets/images/product_sunglasses_acetate.svg';
import cashmereKnitSvg from '../assets/images/product_cashmere_knit.svg';
import velvetLipSvg from '../assets/images/product_velvet_lipstick_duo.svg';
import crossbodySvg from '../assets/images/product_leather_crossbody.svg';
import dressWatchSvg from '../assets/images/product_swiss_dress_watch.svg';
import silkFoulardSvg from '../assets/images/product_silk_foulard.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  originCountry: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  colorGroupLabel?: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'daisy-leather-tote',
    title: 'کیف دستی چرمی ساختاریافته مدل Milano Classic',
    englishModel: 'Milano Structured Tote Bag',
    brandName: 'Bottega-Style Milan',
    originCountry: 'ایتالیا',
    categoryId: 'bags-shoes',
    categoryLabel: 'کیف و کفش برند',
    colorGroupLabel: 'انتخاب رنگ چرم',
    image: leatherToteImg,
    gallery: [leatherToteImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سفارش ایتالیا',
    bestSellerRank: 1,
    shortDescription:
      'کیف دستی زنانه با چرم دانه‌دار دو رنگ (تاپ و عاجی)، قفل فلزی طلایی و بند دوشی قابل تنظیم.',
    fullDescription:
      'این مدل به‌عنوان نمونه کالای منتخب سبد سفارش‌های ایتالیا در دیزی آنلاین شاپ نمایش داده می‌شود. طراحی ایستاده، آستر داخلی جیر و امکان استفاده دستی یا دوشی آن را برای استایل روزمره و رسمی مناسب می‌کند. مشخصات و قیمت‌ها در این پیش‌نمایش نمایشی هستند.',
    variants: [
      {
        id: 'tote-taupe-std',
        label: 'تاپ و عاجی · سایز متوسط',
        colorName: 'تاپ و عاجی',
        colorHex: '#9c8a7b',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۲۸ × ۲۱ × ۱۲ سانتی‌متر',
        price: 18500000,
        originalPrice: 20400000,
        stock: 6,
        image: leatherToteImg,
      },
      {
        id: 'tote-ivory-mini',
        label: 'عاجی روشن · سایز مینی',
        colorName: 'عاجی روشن',
        colorHex: '#e7e1d6',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۲۲ × ۱۶ × ۹ سانتی‌متر',
        price: 15900000,
        stock: 4,
        image: leatherToteImg,
      },
      {
        id: 'tote-espresso-lg',
        label: 'قهوه‌ای اسپرسو · سایز بزرگ',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b3832',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۴ × ۲۵ × ۱۳ سانتی‌متر',
        price: 21200000,
        stock: 0,
        image: leatherToteImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم طبیعی دانه‌دار (نمونه)' },
      { label: 'یراق‌آلات', value: 'قفل چرخشی آبکاری طلایی مات' },
      { label: 'کاربری', value: 'دسته بالایی + بند دوشی جداشدنی' },
      { label: 'مبدأ سفارش (نمونه)', value: 'بوتیک‌های ایتالیا' },
    ],
    faqs: [
      {
        question: 'نحوه انتخاب سایز و رنگ در سفارش‌های خارجی چگونه است؟',
        answer:
          'در این پیش‌نمایش می‌توانید ابعاد و رنگ نمونه را انتخاب کنید؛ در سفارش واقعی کالا دقیقاً بر اساس لینک و مشخصات تاییدشده از فروشگاه مبدأ ثبت می‌شود.',
      },
      {
        question: 'آیا بند دوشی همراه کیف ارسال می‌شود؟',
        answer: 'بله، در مشخصات نمونه این مدل بند دوشی قابل تنظیم همراه کیف قرار دارد.',
      },
    ],
  },
  {
    id: 'daisy-amber-parfum',
    title: 'ادوپرفیوم زنانه مدل Fleur d’Ambre Eau de Parfum',
    englishModel: 'Fleur d’Ambre EDP 100ml',
    brandName: 'Atelier Floral',
    originCountry: 'دبی و انگلیس',
    categoryId: 'perfume',
    categoryLabel: 'عطر و ادکلن',
    colorGroupLabel: 'انتخاب رنگ و رایحه',
    image: nichePerfumeImg,
    gallery: [nichePerfumeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سفارش دبی',
    bestSellerRank: 2,
    shortDescription:
      'ادوپرفیوم ملایم و گرم با نت‌های شکوفه پرتقال، رز سفید و عنبر در شیشه کریستالی تراش‌خورده.',
    fullDescription:
      'نمونه عطر منتخب از بوتیک‌های عطر دبی و لندن برای نمایش ساختار انتخاب حجم و غلظت در دیزی آنلاین شاپ. ترکیب نت‌های گلی و کهربایی برای استفاده چهارفصل طراحی شده و تمام جزئیات آن نمایشی است.',
    variants: [
      {
        id: 'parfum-100ml',
        label: 'شیشه ۱۰۰ میلی‌لیتر · رز عنبری',
        colorName: 'رز عنبری',
        colorHex: '#d49a6a',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '100ml · Eau de Parfum',
        price: 12400000,
        originalPrice: 13800000,
        stock: 8,
        image: nichePerfumeImg,
      },
      {
        id: 'parfum-50ml',
        label: 'شیشه ۵۰ میلی‌لیتر · رز عنبری',
        colorName: 'رز عنبری',
        colorHex: '#d49a6a',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '50ml · Eau de Parfum',
        price: 8200000,
        stock: 11,
        image: nichePerfumeImg,
      },
    ],
    specs: [
      { label: 'نوع رایحه', value: 'گلی · کهربایی · ملایم' },
      { label: 'غلظت', value: 'Eau de Parfum (EDP)' },
      { label: 'نت‌های اصلی', value: 'بهارنارنج، یاس سفید، چوب صندل و عنبر' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های دبی و انگلیس' },
    ],
    faqs: [
      {
        question: 'تفاوت نسخه ۵۰ و ۱۰۰ میلی‌لیتر چیست؟',
        answer: 'ترکیب و غلظت رایحه در هر دو نسخه یکسان است و فقط در حجم شیشه تفاوت دارند.',
      },
    ],
  },
  {
    id: 'daisy-skincare-duo',
    title: 'پک سرم ویتامین C و کرم آبرسان سرامیکی مدل Nordic Glow',
    englishModel: 'Nordic Glow Serum & Cream Set',
    brandName: 'DermaCare Europe',
    originCountry: 'آلمان و کانادا',
    categoryId: 'beauty-skincare',
    categoryLabel: 'آرایشی و مراقبت پوست',
    colorGroupLabel: 'انتخاب فرمولاسیون',
    image: skincareDuoImg,
    gallery: [skincareDuoImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سفارش آلمان',
    bestSellerRank: 3,
    shortDescription:
      'دوقلوی مراقبت از پوست شامل سرم قطره‌چکانی ۳۰ میل و کرم مرطوب‌کننده ۵۰ میل با بافت سبک.',
    fullDescription:
      'این ست به‌عنوان نمونه محصولات داروخانه‌ای و مراقبت پوستی از آلمان و کانادا در پیش‌نمایش قرار گرفته است تا نحوه نمایش حجم، بافت و کاربرد محصولات پوستی را نشان دهد.',
    variants: [
      {
        id: 'skin-glow-dry',
        label: 'مناسب پوست نرمال تا خشک · ست کامل',
        colorName: 'فرمول آبرسان عمیق',
        colorHex: '#d8c5aa',
        optionGroupLabel: 'حجم بسته',
        optionValue: 'سرم 30ml + کرم 50ml',
        price: 6850000,
        originalPrice: 7600000,
        stock: 9,
        image: skincareDuoImg,
      },
      {
        id: 'skin-glow-combo',
        label: 'مناسب پوست مختلط · ست سبک',
        colorName: 'فرمول کنترل چربی',
        colorHex: '#b9c8be',
        optionGroupLabel: 'حجم بسته',
        optionValue: 'سرم 30ml + ژل‌کرم 50ml',
        price: 6500000,
        stock: 5,
        image: skincareDuoImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم روشن‌کننده + کرم مرطوب‌کننده روز و شب' },
      { label: 'ترکیبات کلیدی (نمونه)', value: 'هیالورونیک اسید، نیاسینامید و سرامید' },
      { label: 'بسته‌بندی', value: 'شیشه مات قطره‌چکانی و جار سرامیکی با درپوش چوبی' },
      { label: 'مبدأ سفارش (نمونه)', value: 'داروخانه‌ها و فروشگاه‌های آلمان و کانادا' },
    ],
    faqs: [
      {
        question: 'آیا ترتیب استفاده سرم و کرم تفاوت دارد؟',
        answer:
          'در روتین مراقبت پوستی معمولاً ابتدا سرم روی پوست تمیز زده می‌شود و پس از جذب، کرم مرطوب‌کننده برای قفل رطوبت استفاده می‌گردد.',
      },
    ],
  },
  {
    id: 'daisy-trench-coat',
    title: 'ترنچ‌کت کلاسیک دوخت اروپایی مدل Madrid Sand',
    englishModel: 'Madrid Double-Breasted Trench',
    brandName: 'Zara-Style Madrid',
    originCountry: 'اسپانیا',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک و مد روز',
    colorGroupLabel: 'انتخاب رنگ پارچه',
    image: trenchCoatImg,
    gallery: [trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'سفارش اسپانیا',
    bestSellerRank: 4,
    shortDescription:
      'بارانی دو ردیف دکمه با پارچه کتان-گاباردین ضدآب سبک، کمربند سگک‌دار و آستر کامل.',
    fullDescription:
      'نمونه‌ای از پوشاک فصلی قابل سفارش از فروشگاه‌های اسپانیا و ترکیه. برش کلاسیک، یقه انگلیسی و تن‌خور آزاد آن با انواع استایل‌های پاییزی و بهاری هماهنگ می‌شود. اطلاعات محصول نمونه و قابل ویرایش است.',
    variants: [
      {
        id: 'trench-sand-s',
        label: 'شنی کلاسیک · سایز S',
        colorName: 'شنی کلاسیک',
        colorHex: '#c6b193',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size S (EU 36)',
        price: 11200000,
        originalPrice: 12600000,
        stock: 5,
        image: trenchCoatImg,
      },
      {
        id: 'trench-sand-m',
        label: 'شنی کلاسیک · سایز M',
        colorName: 'شنی کلاسیک',
        colorHex: '#c6b193',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size M (EU 38)',
        price: 11200000,
        originalPrice: 12600000,
        stock: 7,
        image: trenchCoatImg,
      },
      {
        id: 'trench-camel-l',
        label: 'شنی کلاسیک · سایز L',
        colorName: 'شنی کلاسیک',
        colorHex: '#c6b193',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'Size L (EU 40)',
        price: 11500000,
        stock: 3,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'نوع پوشش', value: 'ترنچ‌کت میدی دو ردیف دکمه' },
      { label: 'جنس پارچه (نمونه)', value: 'کتان گاباردین با مقاومت ملایم در برابر باران' },
      { label: 'جزئیات', value: 'کمربند سگک‌دار، بند سرآستین و آستر لطیف' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های اسپانیا و ترکیه' },
    ],
    faqs: [
      {
        question: 'سایزبندی پوشاک اروپایی چگونه تطبیق داده می‌شود؟',
        answer:
          'در صفحه محصول معادل سایز اروپایی (EU) کنار S/M/L درج شده تا انتخاب دقیق‌تری در سفارش‌های خارجی انجام شود.',
      },
    ],
  },
  {
    id: 'daisy-italian-sneakers',
    title: 'کتانی چرم و جیر روزمره مدل Roma Low-Top',
    englishModel: 'Roma Suede & Leather Sneakers',
    brandName: 'Via Veneto Shoes',
    originCountry: 'ایتالیا',
    categoryId: 'bags-shoes',
    categoryLabel: 'کیف و کفش برند',
    colorGroupLabel: 'انتخاب رنگ رویه',
    image: italianSneakersImg,
    gallery: [italianSneakersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کتانی تخت مینیمال با ترکیب چرم کرم‌سفید و پنل‌های جیر بژ، مناسب پیاده‌روی و استایل کژوال.',
    fullDescription:
      'کتانی Roma Low-Top به‌عنوان نمونه کفش برندهای ایتالیایی با کفی طبی نرم و دوخت تمیز طراحی شده است تا انتخاب سایز و رنگ کفش در قالب فروشگاه دیزی آنلاین شاپ قابل آزمایش باشد.',
    variants: [
      {
        id: 'sneaker-cream-37',
        label: 'سفید کرم و جیر بژ · سایز ۳۷',
        colorName: 'کرم و جیر بژ',
        colorHex: '#d9ccb9',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 37',
        price: 14300000,
        originalPrice: 15800000,
        stock: 6,
        image: italianSneakersImg,
      },
      {
        id: 'sneaker-cream-38',
        label: 'سفید کرم و جیر بژ · سایز ۳۸',
        colorName: 'کرم و جیر بژ',
        colorHex: '#d9ccb9',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 38',
        price: 14300000,
        originalPrice: 15800000,
        stock: 4,
        image: italianSneakersImg,
      },
      {
        id: 'sneaker-cream-39',
        label: 'سفید کرم و جیر بژ · سایز ۳۹',
        colorName: 'کرم و جیر بژ',
        colorHex: '#d9ccb9',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 39',
        price: 14300000,
        stock: 5,
        image: italianSneakersImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم نرم + پنل جیر طبیعی (نمونه)' },
      { label: 'جنس زیره', value: 'لاستیک فشرده ضدلغزش و سبک' },
      { label: 'بسته‌شدن', value: 'بند کتان پهن هم‌رنگ' },
      { label: 'مبدأ سفارش (نمونه)', value: 'ایتالیا' },
    ],
    faqs: [
      {
        question: 'نگهداری بخش جیر کفش چگونه است؟',
        answer:
          'برای تمیز کردن قسمت‌های جیر از برس نرم مخصوص جیر و اسپری محافظ بدون شست‌وشوی مستقیم با آب استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'daisy-cashmere-knit',
    title: 'پلیور بافت کشمیر یقه گرد مدل Istanbul Mauve',
    englishModel: 'Istanbul Cashmere Knit Sweater',
    brandName: 'Bosphorus Knit',
    originCountry: 'ترکیه',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک و مد روز',
    colorGroupLabel: 'انتخاب رنگ بافت',
    image: cashmereKnitSvg,
    gallery: [cashmereKnitSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بافت لطیف ترکیبی کشمیر و پشم مرینوس در رنگ یاسی دودی با کشباف ظریف سرآستین و لبه پایین.',
    fullDescription:
      'پلیور مدل Istanbul Mauve نمونه‌ای از محصولات بافت محبوب برای سفارش از برندهای ترکیه است که با وزن سبک و گرمای متعادل برای استفاده روزمره در فصل سرد مناسب است.',
    variants: [
      {
        id: 'knit-mauve-s',
        label: 'یاسی دودی · سایز S/M',
        colorName: 'یاسی دودی',
        colorHex: '#b290b6',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'S / M (Free-Fit)',
        price: 5400000,
        originalPrice: 6100000,
        stock: 10,
        image: cashmereKnitSvg,
      },
      {
        id: 'knit-cream-l',
        label: 'کرم شیری · سایز L',
        colorName: 'کرم شیری',
        colorHex: '#eae3d5',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'L (Relaxed)',
        price: 5600000,
        stock: 6,
        image: cashmereKnitSvg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: '۳۰٪ کشمیر · ۷۰٪ پشم مرینوس لطیف' },
      { label: 'فرم یقه و آستین', value: 'یقه گرد کشباف با آستین رگلان راحت' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های ترکیه' },
    ],
    faqs: [
      {
        question: 'شست‌وشوی بافت کشمیر چگونه انجام شود؟',
        answer: 'شست‌وشوی دستی با آب سرد و خشک‌کردن به‌صورت افقی روی حوله توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'daisy-acetate-sunglasses',
    title: 'عینک آفتابی استات دست‌ساز مدل Como Tortoise',
    englishModel: 'Como Acetate Sunglasses',
    brandName: 'Ottica Milano',
    originCountry: 'ایتالیا',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و عینک',
    colorGroupLabel: 'انتخاب رنگ فریم',
    image: sunglassesSvg,
    gallery: [sunglassesSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'عینک آفتابی با فریم استات لاک‌پشتی، لولای فلزی مقاوم و عدسی با محافظت UV400.',
    fullDescription:
      'مدل Como Tortoise برای نمایش بخش اکسسوری و عینک‌های قابل سفارش از ایتالیا و اتریش آماده شده است. فرم مستطیلی نرم آن با اغلب فرم‌های صورت هماهنگی دارد.',
    variants: [
      {
        id: 'sunglass-tortoise',
        label: 'فریم لاک‌پشتی قهوه‌ای · عدسی دودی بنفش',
        colorName: 'لاک‌پشتی گرم',
        colorHex: '#72442c',
        optionGroupLabel: 'عرض فریم',
        optionValue: '142mm · Bridge 20mm',
        price: 7900000,
        originalPrice: 8800000,
        stock: 7,
        image: sunglassesSvg,
      },
      {
        id: 'sunglass-plum',
        label: 'فریم مشکی آلو‌ای · عدسی دودی',
        colorName: 'مشکی آلو‌ای',
        colorHex: '#3b2942',
        optionGroupLabel: 'عرض فریم',
        optionValue: '142mm · Bridge 20mm',
        price: 7900000,
        stock: 5,
        image: sunglassesSvg,
      },
    ],
    specs: [
      { label: 'جنس فریم', value: 'استات سلولزی صیقلی' },
      { label: 'محافظت نوری', value: 'فیلتر کامل UV400 (نمونه)' },
      { label: 'اقلام همراه', value: 'جعبه سخت و دستمال میکروفایبر' },
      { label: 'مبدأ سفارش (نمونه)', value: 'ایتالیا' },
    ],
    faqs: [],
  },
  {
    id: 'daisy-velvet-lip-duo',
    title: 'ست رژ لب مخملی و رژگونه فشرده مدل Sephora Rose',
    englishModel: 'Velvet Lip & Blush Duo',
    brandName: 'Maison Rose Beauty',
    originCountry: 'آمریکا و کانادا',
    categoryId: 'beauty-skincare',
    categoryLabel: 'آرایشی و مراقبت پوست',
    colorGroupLabel: 'انتخاب شید رنگ',
    image: velvetLipSvg,
    gallery: [velvetLipSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'ست آرایشی شامل رژ لب جامد مات مخملی ۳.۵ گرم و رژگونه پودری ابریشمی با پیگمنت یکدست.',
    fullDescription:
      'این ست نمونه برای علاقه‌مندان خرید لوازم آرایشی برند از فروشگاه‌های آمریکا و کانادا طراحی شده و امکان انتخاب شید رنگ را در صفحه جزئیات فراهم می‌کند.',
    variants: [
      {
        id: 'lip-rosewood',
        label: 'شید Rosewood (رز چوبی)',
        colorName: 'رز چوبی',
        colorHex: '#b85a72',
        optionGroupLabel: 'وزن مجموعه',
        optionValue: 'رژ لب 3.5g + رژگونه 6g',
        price: 4250000,
        originalPrice: 4700000,
        stock: 12,
        image: velvetLipSvg,
      },
      {
        id: 'lip-mauve-petal',
        label: 'شید Mauve Petal (یاسی ملایم)',
        colorName: 'یاسی گلبرگی',
        colorHex: '#a5678a',
        optionGroupLabel: 'وزن مجموعه',
        optionValue: 'رژ لب 3.5g + رژگونه 6g',
        price: 4250000,
        stock: 9,
        image: velvetLipSvg,
      },
    ],
    specs: [
      { label: 'نوع جلوه', value: 'مات مخملی بدون ایجاد خشکی لب' },
      { label: 'وزن خالص', value: 'رژ لب ۳.۵ گرم · رژگونه ۶ گرم' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های آمریکا و کانادا' },
    ],
    faqs: [],
  },
  {
    id: 'daisy-crossbody-bag',
    title: 'کیف دوشی زینی چرم آلو‌ای مدل Kensington Saddle',
    englishModel: 'Kensington Plum Crossbody',
    brandName: 'Mayfair Leather',
    originCountry: 'انگلیس',
    categoryId: 'bags-shoes',
    categoryLabel: 'کیف و کفش برند',
    colorGroupLabel: 'انتخاب رنگ',
    image: crossbodySvg,
    gallery: [crossbodySvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف دوشی جمع‌وجور با درپوش مگنتی، سگک برنجی و بند قابل تنظیم مناسب استفاده روزمره.',
    fullDescription:
      'کیف دوشی Kensington Saddle نمونه‌ای از کیف‌های سبک و کاربردی فروشگاه‌های لندن و اروپا است که فضای مناسبی برای گوشی، کیف پول و لوازم ضروری روزانه دارد.',
    variants: [
      {
        id: 'cb-plum-std',
        label: 'آلو‌ای تیره · سایز استاندارد',
        colorName: 'آلو‌ای تیره',
        colorHex: '#683f5b',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۲۱ × ۱۵ × ۷ سانتی‌متر',
        price: 13600000,
        stock: 5,
        image: crossbodySvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'چرم نرم روکش‌دار با دوخت هم‌رنگ' },
      { label: 'بند', value: 'بند دوشی قابل تنظیم تا ۱۲۰ سانتی‌متر' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های انگلیس' },
    ],
    faqs: [],
  },
  {
    id: 'daisy-dress-watch',
    title: 'ساعت مچی کلاسیک صفحه مینیمال مدل Vienna Rose Gold',
    englishModel: 'Vienna Minimal Dress Watch 34mm',
    brandName: 'Danube Horology',
    originCountry: 'اتریش',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و عینک',
    colorGroupLabel: 'انتخاب رنگ بند و قاب',
    image: dressWatchSvg,
    gallery: [dressWatchSvg],
    hasVariants: false,
    shortDescription:
      'ساعت عقربه‌ای ظریف با قاب ۳۴ میلی‌متری رزگلد، صفحه صدفی روشن و بند چرمی یاسی تیره.',
    fullDescription:
      'ساعت Vienna Minimal یک گزینه نمونه از بخش اکسسوری‌های اتریش و اروپا است که طراحی ساده و ماندگار آن با پوشاک رسمی و روزمره هماهنگ می‌شود.',
    variants: [
      {
        id: 'watch-vienna-34',
        label: 'رزگلد · بند چرمی آلو‌ای',
        colorName: 'رزگلد و آلو‌ای',
        colorHex: '#c9936b',
        optionGroupLabel: 'قطر قاب',
        optionValue: '34mm · Quartz',
        price: 16400000,
        stock: 4,
        image: dressWatchSvg,
      },
    ],
    specs: [
      { label: 'قطر قاب', value: '۳۴ میلی‌متر (ظریف و کلاسیک)' },
      { label: 'جنس بند', value: 'چرم طبیعی دوخته‌شده' },
      { label: 'شیشه', value: 'مینرال مقاوم در برابر خط‌های سطحی' },
      { label: 'مبدأ سفارش (نمونه)', value: 'فروشگاه‌های اتریش و آلمان' },
    ],
    faqs: [],
  },
  {
    id: 'daisy-silk-foulard',
    title: 'شال مربع ابریشم توییل طرح گل دیزی مدل Verona Twill',
    englishModel: 'Verona Silk Scarf 90x90',
    brandName: 'Como Seta',
    originCountry: 'ایتالیا و ترکیه',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و عینک',
    colorGroupLabel: 'انتخاب طرح و رنگ',
    image: silkFoulardSvg,
    gallery: [silkFoulardSvg],
    hasVariants: false,
    shortDescription:
      'اسکارف ۹۰ در ۹۰ سانتی‌متری با ترکیب رنگ یاسی، عاجی و حاشیه طلایی با الهام از گل دیزی.',
    fullDescription:
      'اسکارف ابریشمی Verona Twill یک اکسسوری چندکاره برای استایل کیف، گردن یا مو است که با پالت رنگ امضای دیزی آنلاین شاپ هماهنگی دارد.',
    variants: [
      {
        id: 'scarf-verona-90',
        label: 'یاسی و کرم عاجی · ۹۰×۹۰',
        colorName: 'یاسی و کرم عاجی',
        colorHex: '#b290b6',
        optionGroupLabel: 'ابعاد شال',
        optionValue: '90 × 90 cm · 100% Silk Twill',
        price: 4950000,
        originalPrice: 5500000,
        stock: 8,
        image: silkFoulardSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ابریشم توییل لطیف (نمونه)' },
      { label: 'ابعاد', value: '۹۰ × ۹۰ سانتی‌متر با لبه دور‌دوزی دست‌دوز' },
      { label: 'مبدأ سفارش (نمونه)', value: 'ایتالیا و ترکیه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
