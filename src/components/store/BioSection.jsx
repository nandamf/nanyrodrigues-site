import React from "react";

export default function BioSection() {
  return (
    <section className="bg-warm-linen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <p className="text-terracotta uppercase tracking-[0.25em] text-xs mb-5">
          Quem sou eu
        </p>

        <div className="grid lg:grid-cols-[420px_1fr] gap-16 items-start">

          {/* Foto */}
          <div>
            <img
              src="/images/bio.jpg"
              alt="Nany Rodrigues"
              className="w-full h-[620px] object-cover rounded-sm shadow-sm"
            />
          </div>

          {/* Texto */}
          <div>
            <h2
              className="text-[#2D2422] leading-tight mb-8"
              style={{ fontSize: "clamp(2.3rem,4vw,3.8rem)" }}
            >
              Conectando Movimento e Cura:
              <br />
              A Jornada Transformadora
              <br />
              de uma Ariana Inquieta
            </h2>

            <div className="text-[#2D2422]/80 leading-8 space-y-6 text-lg">

              <p>
                Com a energia vibrante de uma ariana e a paixão que pulsa há
                23 anos no universo da dança, construí uma jornada de
                expressão e cura. Desde cedo, encontrei na arte um refúgio de
                conforto e liberdade, onde a inquietude se transformava em
                movimento.
              </p>

              <p>
                Assim como aprecio a beleza do pôr do sol que tinge o Rio
                Negro, a companhia dos pets e as histórias de livros e
                seriados, trilhei um caminho de profunda conexão comigo mesma
                através da dança.
              </p>

              <p>
                Essa imersão no movimento e no autocuidado floresceu minha
                feminilidade e transformou minha própria vida, revelando uma
                vocação ainda maior: a de ser terapeuta holística e
                professora.
              </p>

              <p>
                Com a mesma dedicação e amor que me guiaram pelos palcos,
                hoje promovo transformações profundas em meus clientes e
                alunos. Unindo a sabedoria ancestral das terapias
                alternativas com a expressividade da dança, crio um espaço
                onde o movimento e a cura se encontram.
              </p>

              <p>
                Minha paixão é guiar outras pessoas em suas jornadas de
                autoconhecimento, utilizando o corpo como ferramenta de
                transformação e o amor como força motriz.
              </p>

              <p>
                Seja para despertar a alegria através da dança ou para
                encontrar equilíbrio nas terapias holísticas, ofereço um
                caminho trilhado com experiência, sensibilidade e a
                convicção de que o movimento e o amor são poderosos agentes
                de transformação.
              </p>

              <p className="font-semibold text-[#2D2422] pt-4">
                Nany Rodrigues
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}