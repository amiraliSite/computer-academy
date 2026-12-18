import Link from 'next/link';
import Icon from './Icons';
import { CATEGORIES } from '../lib/topics';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="f-brand">
            <Link href="/#home" className="logo">
              <span className="logo-mark">
                <Icon name="code" size={20} />
              </span>
              <span className="logo-text">
                آکادمی <b>کامپیوتر</b>
              </span>
            </Link>
            <p className="f-desc">
              مرجع فارسی یادگیری صفر تا صد دنیای کامپیوتر؛ از برنامه‌نویسی تا هک و امنیت،
              سخت‌افزار، شبکه و هوش مصنوعی — ساده، منظم و کاملاً رایگان.
            </p>
            <div className="f-social">
              <a
                className="icon-btn"
                href="https://github.com/amiraliSite"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="صفحه گیت‌هاب امیرعلی محمدی"
                title="صفحه گیت‌هاب من"
              >
                <Icon name="github" size={19} />
              </a>
            </div>
          </div>

          <div className="f-col">
            <h4 className="f-title">دسته‌بندی‌ها</h4>
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/#topics`} className="f-link">
                {c.name}
              </Link>
            ))}
          </div>

          <div className="f-col">
            <h4 className="f-title">دسترسی سریع</h4>
            <Link href="/#home" className="f-link">صفحه اصلی</Link>
            <Link href="/#categories" className="f-link">دسته‌بندی‌ها</Link>
            <Link href="/#topics" className="f-link">همه موضوعات</Link>
            <Link href="/topic/roadmap/" className="f-link">نقشه راه صفر تا صد</Link>
            <Link href="/#about" className="f-link">درباره سازنده</Link>
          </div>

          <div className="f-col">
            <h4 className="f-title">گیت‌هاب</h4>
            <a
              className="f-link"
              href="https://github.com/amiraliSite"
              target="_blank"
              rel="noopener noreferrer"
            >
              صفحه گیت‌هاب من
            </a>
            <a
              className="f-link"
              href="https://github.com/amiraliSite/computer-academy"
              target="_blank"
              rel="noopener noreferrer"
            >
              ریپوی این پروژه
            </a>
            <a
              className="f-link"
              href="https://amiralisite.github.io/wordpress-academy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              آکادمی وردپرس
            </a>
          </div>
        </div>

        <div className="f-credit">
          <div className="creator">
            <span className="creator-avatar">
              <Icon name="code" size={22} />
            </span>
            <div>
              <b>طراحی و توسعه: امیرعلی محمدی</b>
              <span>توسعه‌دهنده وب با بیش از ۳ سال سابقه در طراحی وب</span>
            </div>
          </div>
          <a
            className="btn btn-ghost btn-sm"
            href="https://github.com/amiraliSite"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" size={15} />
            دنبال کردن در گیت‌هاب
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {faYear()} آکادمی کامپیوتر — تمام حقوق محفوظ است.</span>
          <span className="made-with">
            ساخته‌شده با <Icon name="heart" size={13} className="heart" /> برای یادگیرنده‌های فارسی‌زبان
          </span>
        </div>
      </div>
    </footer>
  );
}

function faYear() {
  const y = 1404;
  return String(y).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
}
