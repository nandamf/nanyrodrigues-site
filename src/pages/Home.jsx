import React from 'react';
import Hero from '@/components/store/Hero';
import EditorialSection from '@/components/store/EditorialSection';
import BioSection from '@/components/store/BioSection';
import CategoryVitrine from '@/components/store/CategoryVitrine';

export default function Home() {
  return (
    <>
      <Hero />

      <EditorialSection
        eyebrow="Boas-vindas"
        image="/images/editorial-boas-vindas.png"
        title="Bem-Vinda(o) ao nosso espaço!"
        text="Aqui, o movimento e a quietude convivem em harmonia. Criamos um santuário onde cada gesto é um convite à presença e cada respiro, um retorno a si. Seja para dançar, curar ou simplesmente ser, este é o seu lugar."
      />

      <div className="w-full h-px bg-[#e6e0d8]" />

      <EditorialSection
        reverse
        eyebrow="Modalidades"
        image="/images/editorial-modalidades.png"
        title="A dança como caminho"
        text="Do contemporâneo à dança de raiz, cada modalidade é uma linguagem do corpo. Oferecemos aulas e eventos que celebram a expressão livre, o ritmo e a conexão — para todos os níveis e todos os corpos."
        ctaLabel="Quero saber mais!"
        ctaTo="/danca"
      />

      <BioSection />

      <CategoryVitrine />
    </>
  );
}