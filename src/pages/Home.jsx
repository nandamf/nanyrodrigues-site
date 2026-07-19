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
        eyebrow="Boas-Vindas"
        image="/images/nany-ro.jpeg"
        title="Bem-Vinda(o) ao nosso espaço!"
        text="Por aqui, você encontrará um universo onde a dança e as terapias alternativas se unem em uma jornada de bem-estar integral. Acredito profundamente que um corpo integrado, nutrido pelo autoconhecimento, conectado à energia e espiritualidade, e em constante movimento, é a chave para uma vida plena e vibrante."
        bottomText="Se você busca expressar sua essência através da dança, encontrar equilíbrio e cura com as terapias holísticas, ou simplesmente explorar a profunda conexão entre corpo, mente e espírito, você está no lugar certo!

      Explore, sinta-se à vontade e descubra como o movimento e a energia podem transformar sua jornada."
      />

      <div className="w-full h-px bg-[#e6e0d8]" />

      <EditorialSection
        eyebrow="Modalidades"
        image="/images/danca.png"
        title="Tudo sobre dança!"
        text="Aqui você vai encontrar aulas de dança de salão e dança do ventre, em turmas, pacotes particulares, horários e locais. Também vai encontrar a agenda de eventos!"
        ctaLabel="Quero saber mais!"
        ctaTo="/danca"
      />

      <EditorialSection
        image="/images/terapiaalternativa.png"
        eyebrow="Modalidades"
        title="Terapias alternativas"
        text="Reiki, radiestesia, radiônica, divórcio energético e muitas outras terapias alternativas voltadas para o seu autoconhecimento e evolução."
        ctaLabel="Quero saber mais!"
        ctaTo="/terapias"
      />

      <BioSection />

      <CategoryVitrine />
    </>
  );
}