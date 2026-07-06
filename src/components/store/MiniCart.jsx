import React from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/lib/CartContext';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function MiniCart() {
  const { items, isOpen, setIsOpen, updateQty, removeItem, total } = useCart();

  const handleCheckout = async () => {
    if (items.length === 0) {
      window.alert('Adicione produtos ao carrinho antes de finalizar a compra.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/create_preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            title: item.name || item.title,
            quantity: item.qty || 1,
            unit_price: Number(item.price || 0)
          }))
        })
      });

      const data = await response.json();

      if (!data.init_point) {
        throw new Error(data.error || 'Não foi possível criar o pagamento.');
      }

      window.location.href = data.init_point;
    } catch (error) {
      window.alert(error.message || 'Não foi possível iniciar o pagamento.');
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md backdrop-blur-2xl bg-[#FAF9F6]/85 border-l border-[#e6e0d8] shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-[64px] border-b border-[#e6e0d8]">
          <h2 className="font-heading text-2xl text-[#2D2422]">Seu Carrinho</h2>
          <button className="w-11 h-11 flex items-center justify-center" onClick={() => setIsOpen(false)} aria-label="Fechar carrinho">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="text-[#2D2422]/50 mt-10 text-center">Seu carrinho está vazio.</p>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm bg-[#F2EEE9]" />
                  <div className="flex-1">
                    <p className="font-heading text-lg leading-tight text-[#2D2422]">{item.name}</p>
                    <p className="text-wine text-sm mt-1">{brl(item.price)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button className="w-7 h-7 border border-[#d8cfc4] flex items-center justify-center" onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Diminuir"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm w-5 text-center">{item.qty}</span>
                      <button className="w-7 h-7 border border-[#d8cfc4] flex items-center justify-center" onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Aumentar"><Plus className="w-3 h-3" /></button>
                      <button className="ml-auto text-xs text-[#2D2422]/50 hover:text-wine" onClick={() => removeItem(item.id)}>Remover</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#e6e0d8]">
            <div className="flex justify-between mb-4">
              <span className="text-[#2D2422]/70">Total</span>
              <span className="font-heading text-xl text-[#2D2422]">{brl(total)}</span>
            </div>
            <button
              className="w-full h-12 bg-wine text-[#FAF9F6] tracking-widest text-sm uppercase hover:bg-[#740606] transition-colors"
              onClick={handleCheckout}
            >
              Finalizar Compra
            </button>
          </div>
        )}
      </aside>
    </>
  );
}