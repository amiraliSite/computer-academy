'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import SmartImg from './SmartImg';
import { CATEGORIES, faNum } from '../lib/topics';

export default function Explore({ topics }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t) => {
      const okCat = cat === 'all' || t.cat === cat;
      const okQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        (t.tagline || '').toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [topics, cat, query]);

  const counts = useMemo(() => {
    const c = { all: topics.length };
    topics.forEach((t) => {
      c[t.cat] = (c[t.cat] || 0) + 1;
    });
    return c;
  }, [topics]);

  return (
    <>
      <section className="section" id="categories">
        <div className="container">
          <div className="section-head reveal">
            <span className="kicker">دسته‌بندی‌ها</span>
            <h2 className="sec-title">دوازده دنیای بزرگ کامپیوتر</h2>
            <p className="sec-desc">
              هر دسته یک دنیای کامل است؛ از دوازده دنیا انتخاب کن ببینی امروز می‌خواهی کدام را فتح کنی.
            </p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                className={`cat-card ${cat === c.id ? 'selected' : ''}`}
                style={{ '--c': c.color, '--d': `${i * 60}ms` }}
                onClick={() => {
                  setCat(cat === c.id ? 'all' : c.id);
                  document.getElementById('topics')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="cat-icon">
                  <Icon name={c.icon} size={26} />
                </span>
                <span className="cat-name">{c.name}</span>
                <span className="cat-desc">{c.desc}</span>
                <span className="cat-count">{faNum(counts[c.id] || 0)} موضوع</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="topics">
        <div className="container">
          <div className="section-head reveal">
            <span className="kicker">کتابخانه موضوعات</span>
            <h2 className="sec-title">{faNum(topics.length)} موضوع تخصصی، صفر تا صد</h2>
            <p className="sec-desc">
              روی هر موضوع کلیک کن تا فصل‌هایش، مثال‌هایش و تصاویرش را ببینی — مثل یک کتاب کامل، اما رایگان و فارسی.
            </p>
          </div>

          <div className="toolbar reveal">
            <div className="search-box">
              <Icon name="search" size={18} />
              <input
                type="text"
                className="search-input"
                placeholder="جست‌وجو در موضوعات... مثلاً پایتون یا فیشینگ"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="جست‌وجوی موضوع"
              />
              {query && (
                <button className="icon-btn clear-btn" onClick={() => setQuery('')} aria-label="پاک کردن جست‌وجو">
                  <Icon name="close" size={15} />
                </button>
              )}
            </div>
            <div className="chip-row">
              <button
                className={`chip ${cat === 'all' ? 'active' : ''}`}
                onClick={() => setCat('all')}
              >
                همه ({faNum(counts.all)})
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  className={`chip ${cat === c.id ? 'active' : ''}`}
                  style={{ '--c': c.color }}
                  onClick={() => setCat(c.id)}
                >
                  {c.name} ({faNum(counts[c.id] || 0)})
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <Icon name="search" size={40} />
              <p>موردی پیدا نشد — عبارت دیگری امتحان کن یا دسته را عوض کن.</p>
            </div>
          ) : (
            <div className="topic-grid">
              {filtered.map((t, i) => {
                const c = CATEGORIES.find((x) => x.id === t.cat);
                return (
                  <Link
                    key={t.id}
                    href={`/topic/${t.id}/`}
                    className="topic-card"
                    style={{ '--c': c ? c.color : 'var(--violet)', '--d': `${(i % 12) * 55}ms` }}
                  >
                    <div className="tc-media">
                      <SmartImg src={t.img} alt={t.title} className="tc-img" />
                      <span className="tc-badge">
                        <Icon name={c ? c.icon : 'code'} size={13} />
                        {c ? c.name : ''}
                      </span>
                    </div>
                    <div className="tc-body">
                      <h3 className="tc-title">{t.title}</h3>
                      <p className="tc-tagline">{t.tagline}</p>
                      <div className="tc-meta">
                        <span className="tc-meta-item">
                          <Icon name="layers" size={14} />
                          {faNum(t.chapters.length)} فصل
                        </span>
                        <span className="tc-meta-item">
                          <Icon name="clock" size={14} />
                          {t.read}
                        </span>
                        <span className="tc-meta-item level">{t.level}</span>
                      </div>
                    </div>
                    <span className="tc-arrow">
                      <Icon name="arrowLeft" size={17} />
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
