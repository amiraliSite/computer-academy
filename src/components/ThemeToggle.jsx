'use client';

import { useEffect, useState } from 'react';
import Icon from './Icons';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const t = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    setTheme(t);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('ca-theme', next);
    } catch (e) {}
    setTheme(next);
  };

  return (
    <button
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-label="تغییر تم شب و روز"
      title="تم شب / روز"
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
    </button>
  );
}
