import React, { useState, useEffect } from 'react';
import PageHeader from '@/components/store/PageHeader';
import ProductCard from '@/components/store/ProductCard';
import { terapias } from '@/data/terapias';

export default function Terapias() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula um pequeno atraso de carregamento
    setTimeout(() => {
      setItems(terapias);
      setLoading(false);
    }, 200);
  }, []);

  return (
    <div className="pb-24">
      <div className="bg-warm-linen">
        <PageHeader
          eyebrow="Terapias Alternativas"
          title="Cura Holística"
          subtitle="Práticas que acolhem corpo, mente e espírito. Escolha a experiência que ressoa com o seu momento."
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
        {loading ? (
          <p className="text-center text-[#2D2422]/50">Carregando…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-[#2D2422]/50">Em breve, novas terapias.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}