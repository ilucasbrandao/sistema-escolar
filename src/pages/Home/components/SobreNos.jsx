import { useState, useEffect } from "react";
import { Container } from "../../../components/Container";
import {
  Heart,
  ShieldCheck,
  Target,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import foto1 from "../../../assets/sobreNos/alunos.jpeg";
import foto2 from "../../../assets/sobreNos/alunos2.jpeg";
import foto3 from "../../../assets/sobreNos/alunos3.jpeg";
import foto4 from "../../../assets/sobreNos/professores3.jpeg";
import foto5 from "../../../assets/sobreNos/alunos5.jpeg";
import foto6 from "../../../assets/sobreNos/alunos6.jpeg";
import foto7 from "../../../assets/sobreNos/alunos7.jpeg";

const images = [
  { url: foto1, alt: "Crianças participando de uma atividade" },
  { url: foto2, alt: "Crianças desenhando" },
  { url: foto3, alt: "Alunos reunidos" },
  { url: foto4, alt: "Profissional ensinando aluno" },
  { url: foto5, alt: "Crianças reunidas brincando" },
  { url: foto6, alt: "Crianças realizando tarefa juntas" },
  { url: foto7, alt: "Alunos estudando" },
];

export function SobreNos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Troca automática de imagens sem re-renderizar o timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="sobre"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 sm:py-24 bg-slate-900 border-t border-slate-800/80"
    >
      {/* Elementos decorativos de fundo */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />

      <Container variant="clear">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* CONTEÚDO */}
          <div className="lg:col-span-6 space-y-7">
            {/* Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/80 backdrop-blur-md shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-blue-400">
                Nossa história & propósito
              </span>
            </div>

            {/* Título */}
            <div className="space-y-4">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                Aprender também pode ser uma experiência
                <span className="text-blue-400"> leve e acolhedora.</span>
              </h3>
              <div className="w-16 h-1 rounded-full bg-amber-400" />
            </div>

            {/* Texto */}
            <div className="space-y-4 max-w-xl">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                O
                <strong className="font-semibold text-white">
                  Espaço ao Pé da Letra
                </strong>
                nasceu do desejo de transformar o momento dos estudos em uma
                experiência mais leve, produtiva e acolhedora.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Entendemos que cada aluno possui seu próprio ritmo de
                aprendizagem. Por isso, oferecemos acompanhamento próximo,
                respeitando suas necessidades e valorizando cada conquista.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Nossa equipe auxilia nas tarefas escolares, preparação para
                provas e desenvolvimento da autonomia e da disciplina nos
                estudos.
              </p>
            </div>

            {/* DIFERENCIAIS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* Acolhimento */}
              <div className="group p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-md hover:border-rose-500/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-rose-500/10 mb-3">
                  <Heart className="w-5 h-5 text-rose-400" />
                </div>
                <h4 className="font-semibold text-sm text-white">
                  Acolhimento
                </h4>
                <p className="text-xs mt-1.5 text-slate-400 leading-relaxed">
                  Ambiente seguro e afetivo.
                </p>
              </div>

              {/* Foco Individual */}
              <div className="group p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-md hover:border-blue-500/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/10 mb-3">
                  <Target className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="font-semibold text-sm text-white">
                  Foco Individual
                </h4>
                <p className="text-xs mt-1.5 text-slate-400 leading-relaxed">
                  Atenção ao ritmo de cada aluno.
                </p>
              </div>

              {/* Confiança */}
              <div className="group p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-md hover:border-emerald-500/50 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-500/10 mb-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <h4 className="font-semibold text-sm text-white">Confiança</h4>
                <p className="text-xs mt-1.5 text-slate-400 leading-relaxed">
                  Acompanhamento contínuo.
                </p>
              </div>
            </div>
          </div>

          {/* GALERIA */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg">
              {/* Moldura decorativa */}
              <div className="absolute -top-4 -right-4 w-full h-full rounded-[2rem] bg-blue-500/10 border border-blue-500/20 rotate-2 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-full h-full rounded-[2rem] bg-amber-500/10 border border-amber-500/20 -rotate-2 pointer-events-none" />

              {/* Container das Imagens */}
              <div className="relative w-full h-[380px] sm:h-[450px] rounded-[2rem] overflow-hidden bg-slate-800/80 border border-slate-700 shadow-2xl group">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      index === currentIndex
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  </div>
                ))}

                {/* Botão anterior */}
                <button
                  onClick={prevSlide}
                  aria-label="Imagem anterior"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-900/80 text-white border border-slate-700 shadow-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-slate-800"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Botão próximo */}
                <button
                  onClick={nextSlide}
                  aria-label="Próxima imagem"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-slate-900/80 text-white border border-slate-700 shadow-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-slate-800"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Indicadores (Dots) */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-2 rounded-full bg-slate-950/60 border border-slate-800 backdrop-blur-md">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`Ir para foto ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-6 bg-blue-400"
                          : "w-1.5 bg-slate-600 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
