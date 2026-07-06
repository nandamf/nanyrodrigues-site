import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="group flex flex-col">
      <Link to={`/loja/${product.id}`} className="block">
        <div className="overflow-hidden rounded-sm bg-[#F2EEE9] aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="pt-4 flex-1 flex flex-col">
          <h3 className="font-heading text-xl text-[#2D2422] leading-tight">{product.name}</h3>
          {product.description && <p className="text-[#2D2422]/60 text-sm mt-1 line-clamp-2">{product.description}</p>}
        </div>
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-wine">{brl(product.price)}</span>
        <button
          onClick={() => addItem(product)}
          className="min-h-[44px] px-5 border border-[#2D2422] text-[#2D2422] text-xs uppercase tracking-widest hover:bg-wine hover:text-[#FAF9F6] hover:border-wine transition-colors"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}