import React from 'react';
import { Link } from 'react-router-dom';

const cards = [
  {
    to: '/terapias',
    title: 'Terapias',
    subtitle: 'Cura holística e equilíbrio',
    image: '/images/vitrine-terapias.png',
    tall: true,
  },
  {
    to: '/danca',
    title: 'Aulas de Dança',
    subtitle: 'Movimento e expressão',
    image: '/images/vitrine-danca.png',
    tall: false,
  },
];

export default function CategoryVitrine() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="text-center mb-14">
        <p className="text-terracotta uppercase tracking-[0.25em] text-xs mb-4">Comece agora</p>
        <h2 className="text-[#2D2422]" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>Inicie seu processo!</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="group relative overflow-hidden rounded-sm bg-[#FAF9F6] transition-colors hover:bg-[#B38B71]/10"
          >
            <div className={`overflow-hidden ${c.tall ? 'aspect-[4/5]' : 'aspect-[4/5] md:aspect-[16/12]'}`}>
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-8">
              <p className="text-[#FAF9F6]/80 text-sm tracking-wide">{c.subtitle}</p>
              <h3 className="text-[#FAF9F6] mt-1" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>{c.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}