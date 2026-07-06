import React from 'react';
import { useCart } from '@/lib/CartContext';

export default function CartButton() {
  const { count, setIsOpen } = useCart();
  const filled = count > 0;
  return (
    <button
      onClick={() => setIsOpen(true)}
      aria-label={`Carrinho, ${count} itens`}
      className="relative w-11 h-11 flex items-center justify-center group"
    >
      <span
        className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${
          filled ? 'bg-wine border-wine' : 'border-[#2D2422] group-hover:border-wine'
        }`}
      >
        {filled && <span className="text-[0.65rem] font-body text-[#FAF9F6] leading-none">{count}</span>}
      </span>
    </button>
  );
}