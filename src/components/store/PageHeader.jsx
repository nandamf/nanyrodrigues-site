import React from 'react';

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-4xl mx-auto px-6 text-center pt-20 md:pt-28 pb-12">
      {eyebrow && <p className="text-terracotta uppercase tracking-[0.25em] text-xs mb-5">{eyebrow}</p>}
      <h1 className="text-[#2D2422]" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>{title}</h1>
      {subtitle && <p className="text-[#2D2422]/70 mt-5 text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}