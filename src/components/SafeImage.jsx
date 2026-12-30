import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Minh họa thực tế',
  fallbackGradient = 'from-slate-800 via-sky-900 to-slate-900'
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} text-white p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-10 h-10 text-amber-400 mb-2 opacity-90" />
        <span className="text-sm font-semibold tracking-wide opacity-90">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="eager"
      onError={() => setFailed(true)}
    />
  );
}
