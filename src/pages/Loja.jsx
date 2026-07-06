import React, { useState, useEffect } from 'react';
import PageHeader from '@/components/store/PageHeader';
import ProductCard from '@/components/store/ProductCard';
import { produtos } from '@/data/produtos';

export default function Loja() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula um pequeno atraso de carregamento
    setTimeout(() => {
      setItems(produtos);
      setLoading(false);
    }, 200);
  }, []);

  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Loja"
        title="Objetos de bem-estar"
        subtitle="Uma curadoria de produtos e experiências para nutrir a sua jornada de cura e movimento."
      />
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-8">
        {loading ? (
          <p className="text-center text-[#2D2422]/50">Carregando…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-[#2D2422]/50">Em breve, novos produtos.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}