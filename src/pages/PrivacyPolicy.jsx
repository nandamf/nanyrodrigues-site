import React from 'react';
import PageHeader from '@/components/store/PageHeader';

export default function PrivacyPolicy() {
  return (
    <div className="pb-24">
      <PageHeader eyebrow="Institucional" title="Política de Privacidade" />
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-[#2D2422]/80 leading-relaxed">
        <p>A sua privacidade é importante para nós. Esta política descreve como coletamos, usamos e protegemos as informações que você compartilha ao navegar e realizar compras em nosso site.</p>
        <h2 className="font-heading text-2xl text-[#2D2422] pt-4">Dados coletados</h2>
        <p>Coletamos apenas as informações necessárias para processar pedidos e responder ao seu contato, como nome, e-mail e mensagem enviada por meio dos nossos formulários.</p>
        <h2 className="font-heading text-2xl text-[#2D2422] pt-4">Uso das informações</h2>
        <p>Utilizamos seus dados exclusivamente para comunicação, atendimento e melhoria da sua experiência. Não compartilhamos suas informações com terceiros sem o seu consentimento.</p>
        <h2 className="font-heading text-2xl text-[#2D2422] pt-4">Seus direitos</h2>
        <p>Você pode solicitar a qualquer momento a atualização ou exclusão dos seus dados entrando em contato pelo e-mail ola@sanctuary.com.</p>
      </div>
    </div>
  );
}