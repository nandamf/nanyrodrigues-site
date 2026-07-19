import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import PageHeader from '@/components/store/PageHeader';
import { useCart } from '@/lib/CartContext';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function Finalizar() {
  const { items, total, clear } = useCart();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Seu carrinho está vazio.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({ productId: item.id, qty: item.qty })),
          customer: form
        })
      });
      const data = await response.json();
      if (!response.ok || !data.hostedCheckoutUrl) {
        throw new Error(data.error || 'Não foi possível iniciar o pagamento.');
      }
      clear();
      window.location.href = data.hostedCheckoutUrl;
    } catch (err) {
      setError(err.message || 'Não foi possível iniciar o pagamento.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pb-24">
        <PageHeader eyebrow="Loja" title="Finalizar compra" />
        <div className="max-w-xl mx-auto px-6 md:px-10 mt-8 text-center">
          <p className="text-[#2D2422]/70">Seu carrinho está vazio.</p>
          <Link to="/loja" className="mt-4 inline-block text-wine underline">Voltar para a loja</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <PageHeader eyebrow="Loja" title="Finalizar compra" />
      <div className="max-w-xl mx-auto px-6 md:px-10 mt-8">
        <ul className="divide-y divide-[#e6e0d8] mb-6">
          {items.map((item) => (
            <li key={item.id} className="py-3 flex justify-between text-sm">
              <span>{item.qty}× {item.name}</span>
              <span className="text-wine">{brl(item.qty * item.price)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between font-heading text-lg mb-8">
          <span>Total</span>
          <span className="text-wine">{brl(total)}</span>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-[#2D2422]/80" htmlFor="name">Nome completo</label>
            <input
              id="name"
              required
              value={form.name}
              onChange={handleChange('name')}
              className="w-full h-12 px-4 border border-[#d8cfc4] rounded-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-[#2D2422]/80" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange('email')}
              className="w-full h-12 px-4 border border-[#d8cfc4] rounded-sm bg-white"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-[#2D2422]/80" htmlFor="phone">Telefone (opcional)</label>
            <input
              id="phone"
              value={form.phone}
              onChange={handleChange('phone')}
              className="w-full h-12 px-4 border border-[#d8cfc4] rounded-sm bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-wine text-[#FAF9F6] tracking-widest text-sm uppercase hover:bg-[#740606] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Ir para pagamento
          </button>
        </form>
      </div>
    </div>
  );
}
