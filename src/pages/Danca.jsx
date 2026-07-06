import React from 'react';
import PageHeader from '@/components/store/PageHeader';

export default function Danca() {
  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Dança"
        title="Movimento e presença"
        subtitle="Experiências de dança e expressão corporal em ambiente acolhedor."
      />
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 text-[#2D2422]">
        <p>Em breve, novas experiências de dança e movimento.</p>
      </div>
    </div>
  );
}
