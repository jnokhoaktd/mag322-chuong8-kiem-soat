import React from 'react';

export default function SlideHeader({ badge, title, subtitle, dark = false }) {
  return (
    <div className="flex items-end justify-between gap-6 mb-5 shrink-0">
      <div>
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${
            dark
              ? 'bg-amber-500/15 text-amber-400 border border-amber-400/30'
              : 'bg-sky-100 text-sky-800 border border-sky-200'
          }`}
        >
          {badge}
        </div>
        <h2
          className={`text-[34px] font-extrabold leading-tight tracking-tight ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-base mt-1 font-medium ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
