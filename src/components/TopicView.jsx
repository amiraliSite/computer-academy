'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import SmartImg from './SmartImg';
import { CATEGORIES, faNum } from '../lib/topics';
import { BASE } from '../lib/base';

export default function TopicView({ topic, neighbors, related }) {
  const cat = CATEGORIES.find((c) => c.id === topic.cat);
  const [copied, setCopied] = useState(null);
  const [progress, setProgress] = useState(0);
  const bodyRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const el = bodyRef.current;
      if (!el) return;
      const start = el.offsetTop - 200;
      const total = el.offsetHeight - window.innerHeight + 400;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, total)));
      setProgress(p);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // فصل‌ها با <details> نیتیو کار می‌کنند — حتی بدون JavaScript باز می‌شوند
  const copyCode = async (idx, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(idx);
      setTimeout(() => setCopied(null), 1800);
    } catch (e) {}
  };

  return (
    <article className="tv">
      <div className="reading-progress" aria-hidden="true">
        <span style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>

      <div className="tv-hero">
        <SmartImg src={topic.img} alt={topic.title} className="tv-hero-img" />
        <div className="tv-hero-overlay" />
        <div className="container tv-hero-content">
          <nav className="tv-breadcrumb" aria-label="مسیر صفحه">
            <Link href="/#home">خانه</Link>
            <span>/</span>
            <Link href={`/#topics`} style={{ color: cat ? cat.color : 'inherit' }}>
              {cat ? cat.name : ''}
            </Link>
            <span>/</span>
            <b>{topic.title}</b>
          </nav>
          <span className="kicker">{cat ? cat.name : ''}</span>
          <h1 className="tv-title">{topic.title}</h1>
          <p className="tv-tagline">{topic.tagline}</p>
          <div className="tv-meta">
            <span className="meta-chip">
              <Icon name="layers" size={15} />
              {faNum(topic.chapters.length)} فصل آموزشی
            </span>
            <span className="meta-chip">
              <Icon name="clock" size={15} />
              {topic.read}
            </span>
            <span className="meta-chip">
              <Icon name="award" size={15} />
              سطح: {topic.level}
            </span>
          </div>
          <div className="tv-dl">
            <span className="tv-dl-label">
              <Icon name="download" size={15} />
              دانلود این آموزش:
            </span>
            <a className="tv-dl-btn pdf" href={`${BASE}/downloads/pdf/${topic.id}.pdf`} download title="دانلود نسخه PDF با تصاویر">
              <Icon name="download" size={16} />
              دانلود PDF
            </a>
            <a className="tv-dl-btn ppt" href={`${BASE}/downloads/pptx/${topic.id}.pptx`} download title="دانلود نسخه پاورپوینت با تصاویر">
              <Icon name="presentation" size={16} />
              دانلود پاورپوینت
            </a>
          </div>
        </div>
      </div>

      <div className="container tv-body" ref={bodyRef}>
        <div className="tv-dl-inline reveal">
          <b>این آموزش را دانلود کن:</b>
          <a className="tv-dl-btn pdf" href={`${BASE}/downloads/pdf/${topic.id}.pdf`} download>
            <Icon name="download" size={15} />
            نسخه PDF
          </a>
          <a className="tv-dl-btn ppt" href={`${BASE}/downloads/pptx/${topic.id}.pptx`} download>
            <Icon name="presentation" size={15} />
            نسخه پاورپوینت
          </a>
        </div>
        {topic.chapters.map((ch, i) => (
          <details key={i} className="chapter" open={i === 0}>
            <summary className="chapter-head">
              <span className="ch-num" style={{ '--c': cat ? cat.color : 'var(--violet)' }}>
                {faNum(i + 1)}
              </span>
              <h2 className="ch-title">{ch.t}</h2>
              <span className="ch-chevron">
                <Icon name="chevronDown" size={19} />
              </span>
            </summary>
            <div className="ch-body">
                <p>{ch.body}</p>
                {ch.code && (
                  <div className="code-block">
                    <div className="code-head">
                      <span className="code-lang">
                        <Icon name="terminal" size={14} />
                        مثال عملی
                      </span>
                      <button className="copy-btn" onClick={() => copyCode(i, ch.code)}>
                        <Icon name={copied === i ? 'check' : 'copy'} size={14} />
                        {copied === i ? 'کپی شد' : 'کپی'}
                      </button>
                    </div>
                    <pre dir="ltr">
                      <code>{ch.code}</code>
                    </pre>
                  </div>
                )}
                {ch.tip && (
                  <div className="tip-box">
                    <Icon name="zap" size={16} />
                    <span>{ch.tip}</span>
                  </div>
                )}
              </div>
          </details>
        ))}

        <nav className="tv-nav reveal" aria-label="ناوبری موضوعات">
          {neighbors.prev ? (
            <Link href={`/topic/${neighbors.prev.id}/`} className="tv-nav-card">
              <span className="tv-nav-label">
                <Icon name="arrowRight" size={15} />
                موضوع قبلی
              </span>
              <b>{neighbors.prev.title}</b>
            </Link>
          ) : (
            <span />
          )}
          {neighbors.next ? (
            <Link href={`/topic/${neighbors.next.id}/`} className="tv-nav-card next">
              <span className="tv-nav-label">
                موضوع بعدی
                <Icon name="arrowLeft" size={15} />
              </span>
              <b>{neighbors.next.title}</b>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        {related.length > 0 && (
          <section className="tv-related reveal">
            <h3 className="tv-related-title">موضوعات مرتبط</h3>
            <div className="rel-grid">
              {related.map((r) => (
                <Link key={r.id} href={`/topic/${r.id}/`} className="rel-card">
                  <SmartImg src={r.img} alt={r.title} className="rel-img" />
                  <div className="rel-body">
                    <b>{r.title}</b>
                    <span>
                      {faNum(r.chapters.length)} فصل
                      <Icon name="arrowLeft" size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
