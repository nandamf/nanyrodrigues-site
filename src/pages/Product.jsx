import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '@/components/store/PageHeader';
import { produtos } from '@/data/produtos';
import { useCart } from '@/lib/CartContext';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function Product() {
  const { id } = useParams();
  const { addItem } = useCart();
  const product = produtos.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <div className="pb-24">
        <PageHeader eyebrow="Produto" title="Produto não encontrado" />
        <div className="max-w-4xl mx-auto px-6 md:px-10 mt-8 text-center">
          <p className="text-[#2D2422]/70">Não encontramos esse produto.</p>
          <Link to="/loja" className="mt-4 inline-block text-wine underline">Voltar para a loja</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <PageHeader eyebrow="Loja" title={product.name} />
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-sm bg-[#F2EEE9] overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="font-heading text-2xl text-[#2D2422]">{product.name}</h2>
          <p className="mt-4 text-[#2D2422]/70">{product.description}</p>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-wine text-xl">{brl(product.price)}</span>
            <button
              onClick={() => addItem(product)}
              className="rounded border border-[#2D2422] px-4 py-2 text-sm hover:bg-wine hover:text-[#FAF9F6]"
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
