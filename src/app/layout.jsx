import './globals.css';
import localFont from 'next/font/local';
import RevealObserver from '../components/RevealObserver';

// فونت وزیرمتن — میزبانی لوکال، بدون وابستگی به CDN خارجی
const vazirmatn = localFont({
  src: [
    { path: './fonts/Vazirmatn-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Vazirmatn-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/Vazirmatn-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/Vazirmatn-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: './fonts/Vazirmatn-Black.woff2', weight: '900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-vazir',
  preload: true,
});

export const metadata = {
  title: {
    default: 'آکادمی کامپیوتر | صفر تا صد دنیای کامپیوتر به فارسی',
    template: '%s | آکادمی کامپیوتر',
  },
  description:
    'آموزش صفر تا صد مفاهیم کامپیوتر به زبان فارسی: برنامه‌نویسی، هک و امنیت، سخت‌افزار، موبایل، علم داده، بازی‌سازی، طراحی، رباتیک و درآمد — ۶۶ موضوع تخصصی در دوازده دسته با فصل‌بندی حرفه‌ای، مثال‌های واقعی و تصاویر مرتبط.',
  keywords: [
    'آموزش کامپیوتر', 'برنامه‌نویسی', 'هک', 'امنیت', 'سخت‌افزار', 'نرم‌افزار',
    'شبکه', 'هوش مصنوعی', 'بازی‌سازی', 'فلاتر', 'آردوینو', 'فیگما', 'آموزش فارسی', 'صفر تا صد',
  ],
  authors: [{ name: 'امیرعلی محمدی', url: 'https://github.com/amiraliSite' }],
  openGraph: {
    title: 'آکادمی کامپیوتر | صفر تا صد دنیای کامپیوتر به فارسی',
    description: '۶۶ موضوع تخصصی کامپیوتر در دوازده دسته، با فصل‌بندی حرفه‌ای، مثال‌های واقعی و تصاویر مرتبط — کاملاً فارسی و رایگان.',
    type: 'website',
    locale: 'fa_IR',
  },
};

export const viewport = {
  themeColor: '#070a14',
  width: 'device-width',
  initialScale: 1,
};

const themeInit = `(function(){try{if(localStorage.getItem('ca-theme')==='light'){document.documentElement.dataset.theme='light';}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" data-theme="dark" className={vazirmatn.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
