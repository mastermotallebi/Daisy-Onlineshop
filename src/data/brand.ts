export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
  supportedCountries: string[];
}

export const BRAND: BrandConfig = {
  id: 'daisy-onlineshop',
  persianName: 'دیزی آنلاین شاپ',
  latinName: 'Daisy Onlineshop',
  domainTitle: 'ثبت سفارش و خرید از برندهای بین‌المللی',
  slogan: 'خرید مستقیم از برندهای معتبر دنیا',
  description:
    'ثبت سفارش و خرید آنلاین محصولات و کالاهای خارجی از ترکیه، ایتالیا، اسپانیا، آلمان، کانادا، آمریکا، دبی، اتریش و انگلیس با تمرکز بر دسترسی مشتریان به محصولات برندهای بین‌المللی و فروشگاه‌های معتبر خارجی.',
  previewNotice:
    'این فروشگاه در حال حاضر یک پیش‌نمایش طراحی است؛ قیمت‌ها، موجودی و شرایط ثبت سفارش نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/731379683_18079951376651539_8965506299047413361_n_d8c159d7.jpg`,
  palette: {
    primary: '#8c5c93',
    primaryHover: '#73487a',
    primarySoft: 'rgba(177, 142, 181, 0.18)',
    secondary: '#487a6d',
    background: '#faf7fb',
    surface: '#ffffff',
    surfaceAlt: '#f3ecf5',
    text: '#2b1f2e',
    muted: '#6e5d73',
    border: '#e6daea',
    dark: '#5d3f62',
    darkElevated: '#6f4d75',
  },
  searchKeywords: [
    'کیف چرمی ایتالیا',
    'عطر نیش دبی',
    'ترنچ‌کت اسپانیا',
    'سرم پوستی آلمان',
    'کتانی برند',
    'عینک آفتابی',
  ],
  supportedCountries: [
    'ترکیه',
    'ایتالیا',
    'اسپانیا',
    'آلمان',
    'کانادا',
    'آمریکا',
    'دبی',
    'اتریش',
    'انگلیس',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
