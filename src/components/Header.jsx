'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import ThemeToggle from './ThemeToggle';

const NAV = [
  { href: '/#home', label: 'خانه' },
  { href: '/#categories', label: 'دسته‌بندی‌ها' },
  { href: '/#topics', label: 'موضوعات' },
  { href: '/#about', label: 'درباره سازنده' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Link href="/#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">
            <Icon name="code" size={20} />
          </span>
          <span className="logo-text">
            آکادمی <b>کامپیوتر</b>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="منوی اصلی">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <a
            className="nav-link nav-github-mobile"
            href="https://github.com/amiraliSite"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            گیت‌هاب من
          </a>
        </nav>

        <div className="header-actions">
          <a
            className="icon-btn"
            href="https://github.com/amiraliSite"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="صفحه گیت‌هاب من"
            title="صفحه گیت‌هاب من"
          >
            <Icon name="github" size={19} />
          </a>
          <ThemeToggle />
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="باز و بسته کردن منو"
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
