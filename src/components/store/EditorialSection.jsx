import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function EditorialSection({
  image,
  eyebrow,
  title,
  text,
  bottomText,
  ctaLabel,
  ctaTo,
  reverse
}) {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${reverse ? 'md:[direction:rtl]' : ''}`}>
        <div className="[direction:ltr] overflow-hidden rounded-sm">
          <img
            src={image}
            alt={title}
            className="w-full aspect-[4/3] object-cover"
          />
        </div>

        <div className="[direction:ltr]">
          {eyebrow && (
            <p className="text-terracotta uppercase tracking-[0.25em] text-xs mb-4">
              {eyebrow}
            </p>
          )}

          <h2
            className="text-[#2D2422]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            {title}
          </h2>

          <p className="text-[#2D2422]/75 mt-5 leading-relaxed">
            {text}
          </p>

          {ctaLabel && (
            <Link
              to={ctaTo}
              className="group inline-flex items-center gap-2 mt-8 text-wine tracking-wide min-h-[44px]"
            >
              {ctaLabel}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>

      {/* Texto abaixo da imagem e do conteúdo */}
      {bottomText && (
        <div className="mt-12 max-w-5xl mx-auto">
          <p className="text-center text-[#2D2422] leading-8 whitespace-pre-line">
            {bottomText}
          </p>
        </div>
      )}
    </section>
  );
}