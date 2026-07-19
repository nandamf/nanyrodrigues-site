import React, { useEffect, useState } from 'react';
import { LogOut, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/AuthContext';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

const STATUS_LABEL = {
  pending: 'Pendente',
  paid: 'Pago',
  failed: 'Falhou'
};

const STATUS_CLASS = {
  pending: 'bg-amber-100 text-amber-800',
  paid: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800'
};

export default function Admin() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch('/api/orders/admin/all', { credentials: 'include' });
        if (!response.ok) throw new Error('Não foi possível carregar os pedidos.');
        const data = await response.json();
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f1e8] px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-[#2D2422]">Pedidos</h1>
            <p className="text-sm text-[#7a716b]">Logada como {user?.email}</p>
          </div>
          <Button variant="outline" onClick={() => logout()}>
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-[#7a716b]">
            <Loader2 className="w-4 h-4 animate-spin" /> Carregando pedidos…
          </div>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : orders.length === 0 ? (
          <p className="text-[#7a716b]">Nenhum pedido ainda.</p>
        ) : (
          <div className="rounded-2xl border border-[#e6dfd6] bg-white overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#f2ece2] text-left text-[#7a716b]">
                <tr>
                  <th className="px-4 py-3 font-medium">Data</th>
                  <th className="px-4 py-3 font-medium">Cliente</th>
                  <th className="px-4 py-3 font-medium">Itens</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-[#e6dfd6] align-top">
                    <td className="px-4 py-3 whitespace-nowrap">
                      {new Date(order.created_at).toLocaleString('pt-BR')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#2D2422]">{order.customer_name}</div>
                      <div className="text-[#7a716b]">{order.customer_email}</div>
                      {order.customer_phone && <div className="text-[#7a716b]">{order.customer_phone}</div>}
                    </td>
                    <td className="px-4 py-3">
                      {order.items.map((item, i) => (
                        <div key={i}>
                          {item.qty}× {item.product_name}
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-3 font-medium">{brl(order.total)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_CLASS[order.status] || ''}`}>
                        {STATUS_LABEL[order.status] || order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
