import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle, Loader2 } from 'lucide-react';
import PageHeader from '@/components/store/PageHeader';

const brl = (n) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

const POLL_INTERVAL_MS = 3000;
const MAX_POLLS = 20;

export default function PedidoConfirmacao() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const pollCount = useRef(0);

  useEffect(() => {
    let cancelled = false;
    let timeoutId;

    const fetchStatus = async () => {
      try {
        const response = await fetch(`/api/orders/${orderId}/status`);
        if (!response.ok) throw new Error('Pedido não encontrado.');
        const data = await response.json();
        if (cancelled) return;
        setOrder(data);

        pollCount.current += 1;
        if (data.status === 'pending' && pollCount.current < MAX_POLLS) {
          timeoutId = setTimeout(fetchStatus, POLL_INTERVAL_MS);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    };

    fetchStatus();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [orderId]);

  return (
    <div className="pb-24">
      <PageHeader eyebrow="Loja" title="Seu pedido" />
      <div className="max-w-xl mx-auto px-6 md:px-10 mt-8 text-center">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : !order ? (
          <div className="flex items-center justify-center gap-2 text-[#2D2422]/70">
            <Loader2 className="w-5 h-5 animate-spin" /> Verificando pagamento…
          </div>
        ) : order.status === 'paid' ? (
          <div>
            <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-[#2D2422]">Pagamento confirmado!</h2>
            <p className="mt-2 text-[#2D2422]/70">Obrigada pela compra. Total: {brl(order.total)}</p>
          </div>
        ) : order.status === 'failed' ? (
          <div>
            <XCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-[#2D2422]">Pagamento não foi concluído</h2>
            <p className="mt-2 text-[#2D2422]/70">Você pode tentar novamente a partir da loja.</p>
          </div>
        ) : (
          <div>
            <Clock className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-[#2D2422]">Aguardando confirmação</h2>
            <p className="mt-2 text-[#2D2422]/70">
              Assim que o pagamento for confirmado você verá a atualização aqui.
            </p>
          </div>
        )}
        <Link to="/loja" className="mt-8 inline-block text-wine underline">Voltar para a loja</Link>
      </div>
    </div>
  );
}
