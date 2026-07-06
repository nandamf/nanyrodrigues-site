
import React, { useState } from 'react';
import PageHeader from '@/components/store/PageHeader';
import { Instagram, Mail, MapPin } from 'lucide-react';

export default function Contato() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pb-24">
      <div className="bg-warm-linen">
        <PageHeader
          eyebrow="Fale Conosco"
          title="Vamos conversar"
          subtitle="Tem uma dúvida, quer agendar uma vivência ou apenas dizer olá? Estamos por aqui."
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-10 mt-16 grid md:grid-cols-2 gap-14">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-terracotta mt-1" />
            <div><p className="font-heading text-lg text-[#2D2422]">Estúdio</p><p className="text-[#2D2422]/70">Rua das Flores, 123 — Vila Serena</p></div>
          </div>
          <div className="flex items-start gap-4">
            <Mail className="w-5 h-5 text-terracotta mt-1" />
            <div><p className="font-heading text-lg text-[#2D2422]">E-mail</p><a href="mailto:ola@sanctuary.com" className="text-wine hover:underline">ola@sanctuary.com</a></div>
          </div>
          <div className="flex items-start gap-4">
            <Instagram className="w-5 h-5 text-terracotta mt-1" />
            <div><p className="font-heading text-lg text-[#2D2422]">Redes</p><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-wine hover:underline">@sanctuary</a></div>
          </div>
          <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[48px] px-8 bg-wine text-[#FAF9F6] tracking-widest text-sm uppercase hover:bg-[#740606] transition-colors">
            Chamar no WhatsApp
          </a>
        </div>

        {sent ? (
          <div className="flex items-center justify-center bg-warm-linen rounded-sm p-10 text-center">
            <p className="font-heading text-2xl text-[#2D2422]">Obrigada! Sua mensagem foi enviada. 🤍</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input required placeholder="Seu nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full min-h-[48px] px-4 bg-[#FAF9F6] border border-[#d8cfc4] focus:border-wine outline-none" />
            <input required type="email" placeholder="Seu e-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full min-h-[48px] px-4 bg-[#FAF9F6] border border-[#d8cfc4] focus:border-wine outline-none" />
            <textarea required placeholder="Sua mensagem" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full p-4 bg-[#FAF9F6] border border-[#d8cfc4] focus:border-wine outline-none resize-none" />
            <button type="submit" className="w-full min-h-[48px] bg-[#2D2422] text-[#FAF9F6] tracking-widest text-sm uppercase hover:bg-wine transition-colors">Enviar mensagem</button>
          </form>
        )}
      </div>
    </div>
  );
}