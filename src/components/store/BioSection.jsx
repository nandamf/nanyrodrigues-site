import React from 'react';

export default function BioSection() {
  return (
    <section className="bg-warm-linen py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-terracotta uppercase tracking-[0.25em] text-xs mb-6">Quem Sou Eu</p>
        <h2 className="text-[#2D2422] mb-10" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          Uma jornada entre o movimento e a alma
        </h2>
        <img
          src="/images/bio-retrato.png"
          alt="Retrato sereno da fundadora, dançarina e terapeuta"
          className="w-40 h-48 object-cover mx-auto mb-10 rounded-sm"
        />
        <p className="drop-cap text-[#2D2422]/80 text-left leading-[1.8]">
          Desde criança, encontrei na dança uma forma de expressar aquilo que as palavras não alcançavam.
          Ao longo dos anos, essa paixão me conduziu a um caminho mais profundo — o das terapias holísticas,
          onde aprendi que o corpo e o espírito falam a mesma língua. Hoje, dedico minha vida a criar espaços
          onde cada pessoa possa se reconectar com sua própria essência, através do movimento consciente e de
          práticas que acolhem a alma. Este santuário nasceu desse desejo: um lugar de cura, presença e beleza,
          onde você é sempre bem-vinda(o) exatamente como é.
        </p>
      </div>
    </section>
  );
}