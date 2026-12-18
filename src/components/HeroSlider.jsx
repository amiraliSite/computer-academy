'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import SmartImg from './SmartImg';
import { IMG } from '../lib/images';

const SLIDES = [
  {
    img: IMG.heroCoding,
    kicker: 'آکادمی کامپیوتر',
    title: 'صفر تا صد دنیای کامپیوتر',
    desc: 'از برنامه‌نویسی و هک و امنیت تا بازی‌سازی، رباتیک و درآمد دلاری — دوازده دنیای کامل کامپیوتر به فارسی ساده، با مثال‌های واقعی و فصل‌بندی حرفه‌ای.',
    cta: { href: '/#topics', label: 'شروع یادگیری' },
    cta2: { href: '/topic/roadmap/', label: 'نقشه راه صفر تا صد' },
  },
  {
    img: IMG.hacker,
    kicker: 'هک و امنیت',
    title: 'دنیای هک را درست یاد بگیر',
    desc: 'از فیشینگ و بدافزار تا رمزنگاری و هک اخلاقی — بفهم مهاجمان چطور فکر می‌کنند تا همیشه یک قدم جلوتر باشی.',
    cta: { href: '/topic/world-of-hacking/', label: 'ورود به دنیای هک' },
    cta2: { href: '/#categories', label: 'دیدن دسته‌بندی‌ها' },
  },
  {
    img: IMG.gpu,
    kicker: 'سخت‌افزار',
    title: 'قلب تپنده کامپیوترت را بشناس',
    desc: 'پردازنده، رم، کارت گرافیک و مادربرد — اگر بدانی هر قطعه چه می‌کند، دیگر هیچ فروشنده‌ای نمی‌تواند سرت کلاه بگذارد.',
    cta: { href: '/topic/cpu/', label: 'آشنایی با پردازنده' },
    cta2: { href: '/topic/pc-build/', label: 'مونتاژ کامپیوتر' },
  },
  {
    img: IMG.ai,
    kicker: 'هوش مصنوعی و آینده',
    title: 'آینده با هوش مصنوعی نوشته می‌شود',
    desc: 'یادگیری ماشین، مدل‌های زبانی و چت‌بات‌ها — آینده را با زبانی ساده و مثال‌های ملموس درک کن.',
    cta: { href: '/topic/what-is-ai/', label: 'هوش مصنوعی چیست؟' },
    cta2: { href: '/topic/machine-learning/', label: 'یادگیری ماشین' },
  },
  {
    img: IMG.server,
    kicker: 'شبکه و اینترنت',
    title: 'رازهای پشت‌صحنه اینترنت',
    desc: 'یک کلیک، هزاران کیلومتر سفر — بفهم دیتای تو چگونه با IP و DNS و HTTPS به مقصد می‌رسد.',
    cta: { href: '/topic/how-internet-works/', label: 'اینترنت چگونه کار می‌کند؟' },
    cta2: { href: '/topic/ip-dns/', label: 'آدرس IP و DNS' },
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (dir) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero"
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <div key={i} className={`slide ${i === index ? 'active' : ''}`}>
          <SmartImg src={s.img} alt={s.title} className="slide-bg" priority={i === 0} />
          <div className="hero-overlay" />
          <div className="container slide-content">
            <span className="kicker">{s.kicker}</span>
            <h1 className="hero-title">{s.title}</h1>
            <p className="hero-desc">{s.desc}</p>
            <div className="hero-cta-row">
              <Link href={s.cta.href} className="btn btn-primary">
                <Icon name="play" size={16} />
                {s.cta.label}
              </Link>
              <Link href={s.cta2.href} className="btn btn-ghost">
                {s.cta2.label}
                <Icon name="arrowLeft" size={16} />
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button className="slider-arrow next" onClick={() => go(1)} aria-label="اسلاید بعدی">
        <Icon name="arrowLeft" size={22} />
      </button>
      <button className="slider-arrow prev" onClick={() => go(-1)} aria-label="اسلاید قبلی">
        <Icon name="arrowRight" size={22} />
      </button>

      <div className="slider-dots" role="tablist" aria-label="انتخاب اسلاید">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`اسلاید ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
