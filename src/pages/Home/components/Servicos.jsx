import { useState, useEffect } from "react";
import { Container } from "../../../components/Container";
import {
  Users,
  BookOpen,
  Smartphone,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import professores1 from "../../../assets/sobreNos/professores1.jpg";
import professores2 from "../../../assets/sobreNos/professores2.jpg";

const fotosProfissionais = [
  {
    url: professores1,
    alt: "Equipe de professores do Espaço ao Pé da Letra",
  },
  {
    url: professores2,
    alt: "Equipe em reunião de alinhamento pedagógico",
  },
];

export function Servicos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? fotosProfissionais.length - 1 : prev - 1,
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === fotosProfissionais.length - 1 ? 0 : prev + 1,
    );
  };

  // Troca automática das fotos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === fotosProfissionais.length - 1 ? 0 : prev + 1,
      );
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="servicos"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 sm:py-24 bg-blue-50/50 border-t border-blue-100"
    >
      {/* ELEMENTOS DECORATIVOS DE FUNDO (LÚDICOS E SUAVES) */}
      <div className="absolute -top-32 right-0 w-80 h-80 rounded-full bg-blue-200/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-0 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl pointer-events-none" />

      <Container variant="clear">
        <div className="relative z-10 text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight tracking-tight">
            Uma metodologia pensada para{" "}
            <span className="text-blue-600">cada etapa</span> do aprendizado.
          </h3>

          <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed max-w-2xl mx-auto">
            Acompanhamos a rotina escolar de forma próxima, organizada e
            acolhedora, ajudando cada estudante a desenvolver confiança e
            autonomia.
          </p>
        </div>

        {/* GRID DE SERVIÇOS */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Acompanhamento */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-white border border-slate-100 hover:border-blue-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-blue-100 mb-5 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>

            <h4 className="text-base font-bold text-slate-800 mb-2">
              Acompanhamento Diário
            </h4>

            <p className="text-sm text-slate-500 leading-relaxed">
              Auxílio na realização das atividades de casa, trabalhos escolares
              e organização da rotina de estudos.
            </p>
          </div>

          {/* Card 2: Equipe */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-white border border-slate-100 hover:border-emerald-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-emerald-100 mb-5 group-hover:scale-105 transition-transform">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>

            <h4 className="text-base font-bold text-slate-800 mb-2">
              Equipe Especializada
            </h4>

            <p className="text-sm text-slate-500 leading-relaxed">
              Profissionais qualificados e comprometidos com uma abordagem
              individualizada para cada estudante.
            </p>
          </div>

          {/* Card 3: Provas */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-white border border-slate-100 hover:border-purple-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-purple-100 mb-5 group-hover:scale-105 transition-transform">
              <Award className="w-6 h-6 text-purple-600" />
            </div>

            <h4 className="text-base font-bold text-slate-800 mb-2">
              Preparação para Provas
            </h4>

            <p className="text-sm text-slate-500 leading-relaxed">
              Revisão dos conteúdos e acompanhamento direcionado para que o
              aluno chegue às avaliações mais preparado e confiante.
            </p>
          </div>

          {/* Card 4: Diário Digital */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-white border border-slate-100 hover:border-amber-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-amber-100 mb-5 group-hover:scale-105 transition-transform">
              <Smartphone className="w-6 h-6 text-amber-600" />
            </div>

            <div className="flex items-center gap-2 mb-2">
              <h4 className="text-base font-bold text-slate-800">
                Diário Digital
              </h4>

              <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 border border-amber-200">
                Premium
              </span>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              Plataforma exclusiva para os pais acompanharem frequência, tarefas
              e evolução do estudante.
            </p>
          </div>
        </div>

        {/* GALERIA DA EQUIPE */}
        <div className="relative z-10 mt-12 sm:mt-16 max-w-4xl mx-auto">
          {/* Molduras decorativas coloridas de fundo */}
          <div className="absolute -top-3 -right-3 w-full h-full rounded-[2rem] bg-blue-200/70 rotate-1 pointer-events-none" />
          <div className="absolute -bottom-3 -left-3 w-full h-full rounded-[2rem] bg-amber-200/70 -rotate-1 pointer-events-none" />

          {/* Container da galeria */}
          <div className="relative bg-white border border-slate-100 rounded-[2rem] p-2 sm:p-3 shadow-xl">
            <div className="relative w-full h-64 sm:h-80 md:h-[400px] lg:h-[440px] rounded-[1.5rem] overflow-hidden group">
              {/* Fotos */}
              {fotosProfissionais.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === currentIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover object-center"
                  />

                  {/* Gradiente inferior mais suave para o tema claro */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ))}

              {/* Botão anterior */}
              <button
                onClick={prevSlide}
                aria-label="Foto anterior"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md transition-all duration-300 active:scale-95 border border-slate-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Botão próximo */}
              <button
                onClick={nextSlide}
                aria-label="Próxima foto"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md transition-all duration-300 active:scale-95 border border-slate-100"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
