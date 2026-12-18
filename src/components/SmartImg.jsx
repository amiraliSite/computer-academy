'use client';

import { useState } from 'react';
import Icon from './Icons';

export default function SmartImg({ src, alt = '', className = '', priority = false }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <Icon name="image" size={34} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      decoding={priority ? 'async' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
