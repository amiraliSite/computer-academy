import Link from 'next/link';
import Icon from '../components/Icons';
import Header from '../components/Header';
import HeroSlider from '../components/HeroSlider';
import Explore from '../components/Explore';
import Footer from '../components/Footer';
import { TOPICS, TOTAL_CHAPTERS, CATEGORIES, faNum } from '../lib/topics';

const FEATURES = [
  {
    icon: 'layers',
    title: 'فصل‌بندی حرفه‌ای',
    desc: 'هر موضوع به فصل‌های کوتاه و منظم تقسیم شده تا یادگیری قدم‌به‌قدم و بدون خستگی پیش برود.',
  },
  {
    icon: 'terminal',
    title: 'مثال‌های واقعی',
    desc: 'کدها، دستورات ترمینال و مثال‌های عملی که می‌توانی همین الان خودت امتحان کنی.',
  },
  {
    icon: 'image',
    title: 'تصاویر جامع و مرتبط',
    desc: 'برای هر موضوع تصویر واقعی و مرتبط انتخاب شده تا مفهوم در ذهنت ماندگار شود.',
  },
  {
    icon: 'heart',
    title: 'کاملاً فارسی و رایگان',
    desc: 'همه‌چیز به زبان ساده فارسی، بدون ثبت‌نام، بدون هزینه و بدون تبلیغ مزاحم.',
  },
];

export default function HomePage() {
  const stats = [
    { num: `${faNum(TOPICS.length)}`, label: 'موضوع تخصصی' },
    { num: `${faNum(TOTAL_CHAPTERS)}+`, label: 'فصل آموزشی' },
    { num: faNum(CATEGORIES.length), label: 'دسته‌بندی کامل' },
    { num: '۱۰۰٪', label: 'رایگان و فارسی' },
  ];

  return (
    <>
      <Header />
      <main>
        <HeroSlider />

        <section className="stats-band">
          <div className="container stats-grid">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat-num grad-text">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <Explore topics={TOPICS} />

        <section className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">چرا آکادمی کامپیوتر؟</span>
              <h2 className="sec-title">یادگیری که ادامه‌دار است</h2>
              <p className="sec-desc">
                هیچ‌کس یک‌شبه حرفه‌ای نشد؛ اما با مسیر درست، مثال‌های خوب و مرور منظم، همه‌چیز ممکن است.
              </p>
            </div>
            <div className="feature-grid">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="feature-card reveal" style={{ '--d': `${i * 70}ms` }}>
                  <span className="feature-icon">
                    <Icon name={f.icon} size={24} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">درباره سازنده</span>
              <h2 className="sec-title">پشت این آکادمی چه کسی است؟</h2>
            </div>
            <div className="about-card reveal">
              <span className="avatar">
                <Icon name="code" size={34} />
              </span>
              <div className="about-body">
                <h3 className="about-name">امیرعلی محمدی</h3>
                <span className="about-role">طراح و توسعه‌دهنده وب — بیش از ۳ سال سابقه در طراحی وب</span>
                <p className="about-bio">
                  من باور دارم یادگیری کامپیوتر نباید فقط مخصوص یک عده خاص باشد؛ به همین دلیل این
                  آکادمی را با زبان فارسی ساده، مثال‌های واقعی و ساختاری منظم ساختم تا هر کسی از هر
                  جایی که هست، بتواند قدم‌به‌قدم جلو برود. اگر این پروژه برایت مفید بود، در گیت‌هاب
                  دنبالش کن تا پروژه‌های بعدی را از دست ندهی.
                </p>
                <div className="about-badges">
                  <span className="badge">Next.js</span>
                  <span className="badge">React</span>
                  <span className="badge">طراحی ریسپانسیو</span>
                  <span className="badge">UI/UX</span>
                  <span className="badge">سئو و بهینه‌سازی</span>
                </div>
                <div className="about-actions">
                  <a
                    className="btn btn-primary"
                    href="https://github.com/amiraliSite"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" size={16} />
                    صفحه گیت‌هاب من
                  </a>
                  <a
                    className="btn btn-ghost"
                    href="https://github.com/amiraliSite/computer-academy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="star" size={15} />
                    ستاره دادن به پروژه
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="container cta-inner reveal">
            <span className="kicker">همین حالا شروع کن</span>
            <h2 className="cta-title">
              آماده‌ای صفر تا صد کامپیوتر را فتح کنی؟
            </h2>
            <p className="cta-desc">
              از نقشه راه شروع کن یا مستقیم برو سراغ موضوعی که همیشه دوست داشتی یاد بگیری.
            </p>
            <div className="cta-actions">
              <Link href="/topic/roadmap/" className="btn btn-primary btn-lg">
                <Icon name="route" size={17} />
                شروع از نقشه راه
              </Link>
              <Link href="/#topics" className="btn btn-ghost btn-lg">
                <Icon name="book" size={17} />
                مرور همه موضوعات
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
