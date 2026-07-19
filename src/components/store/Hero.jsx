import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: '/images/hero-danca.jpeg',
    title: 'Aulas de Dança!',
    subtitle: 'Movimento é a linguagem da alma!',
    to: '/danca',
  },
  {
    image: '/images/terapias.jpg',
    title: 'Terapias que Curam',
    subtitle: 'Reencontre seu equilíbrio interior.',
    to: '/terapias',
  },
  {
    image: 'images/apropriese.png',
    title: 'AproprieSi',
    subtitle: 'O Despertar Consciente da Força Original Femenina.',
    to: '/loja',
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        >
          <img src={s.image} alt={s.subtitle} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1
          key={active}
          className="text-[#FAF9F6] font-heading leading-[1.05] animate-in fade-in slide-in-from-bottom-4 duration-1000"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
        >
          {slides[active].title}
        </h1>
        <p className="text-[#FAF9F6]/90 mt-5 text-lg md:text-xl max-w-xl">{slides[active].subtitle}</p>
        <Link
          to={slides[active].to}
          className="mt-9 inline-flex items-center justify-center min-h-[48px] px-10 border border-[#FAF9F6] text-[#FAF9F6] tracking-[0.2em] text-sm uppercase hover:bg-[#FAF9F6] hover:text-[#2D2422] transition-colors"
        >
          Explorar
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-[3px] transition-all ${i === active ? 'w-8 bg-[#FAF9F6]' : 'w-4 bg-[#FAF9F6]/50'}`}
          />
        ))}
      </div>
    </section>
  );
}