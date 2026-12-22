import { useState, useEffect } from "react";
import { Users, BookOpen, Smartphone, Award, ChevronLeft, ChevronRight } from "lucide-react";

import professores1 from "../../../assets/sobreNos/professores1.jpg";
import professores2 from "../../../assets/sobreNos/professores2.jpg";
import alunos4 from "../../../assets/sobreNos/alunos4.jpeg";
import alunos5 from "../../../assets/sobreNos/alunos5.jpeg";
import alunos6 from "../../../assets/sobreNos/alunos6.jpeg";

const fotosProfissionais = [
  { url: professores1, alt: "Equipe de professores do Espaço ao Pé da Letra" },
  { url: professores2, alt: "Equipe em reunião de alinhamento pedagógico" },
];

const ETAPAS = [
  { foto: alunos4, titulo: "Educação Infantil", texto: "Alfabetização e coordenação com brincadeira.", faixa: "Infantil III ao V" },
  { foto: alunos5, titulo: "Ensino Fundamental I", texto: "Leitura, escrita e matemática com acompanhamento.", faixa: "1º ao 5º ano" },
  { foto: alunos6, titulo: "Ensino Fundamental II", texto: "Organização de estudos e apoio por disciplina.", faixa: "6º ao 9º ano" },
];

const SERVICOS = [
  { icone: BookOpen, titulo: "Acompanhamento diário", texto: "Auxílio nas atividades de casa, trabalhos escolares e organização da rotina de estudos." },
  { icone: Users, titulo: "Equipe especializada", texto: "Profissionais qualificados, com abordagem individualizada para cada estudante." },
  { icone: Award, titulo: "Preparação para provas", texto: "Revisão dos conteúdos para o aluno chegar às avaliações mais preparado e confiante." },
  { icone: Smartphone, titulo: "Diário digital", selo: "Premium", texto: "Plataforma para os pais acompanharem a evolução do estudante." },
];

const CARD = "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

export function Servicos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevSlide = () => setCurrentIndex((p) => (p === 0 ? fotosProfissionais.length - 1 : p - 1));
  const nextSlide = () => setCurrentIndex((p) => (p === fotosProfissionais.length - 1 ? 0 : p + 1));

  useEffect(() => {
    const timer = setInterval(() => setCurrentIndex((p) => (p === fotosProfissionais.length - 1 ? 0 : p + 1)), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="servicos" className="bg-slate-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col gap-8">
          <h2 className="text-3xl sm:text-4xl leading-tight font-extrabold text-brown">Atendemos cada etapa</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ETAPAS.map((e) => (
              <div key={e.titulo} className={`${CARD} overflow-hidden`}>
                <img src={e.foto} alt={e.titulo} className="w-full h-44 object-cover" />
                <div className="p-5 flex flex-col gap-2">
                  <b className="text-[19px] text-brown">{e.titulo}</b>
                  <span className="text-[15px] leading-[22px] text-slate-600">{e.texto}</span>
                  <span className="self-start inline-flex rounded-full bg-blue-50 text-blue-700 px-2.5 py-1 text-[13px] font-bold">{e.faixa}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl leading-tight font-extrabold text-brown">Como funciona</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">
              Acompanhamos a rotina escolar de forma próxima, organizada e acolhedora, ajudando cada estudante a ganhar confiança e autonomia.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICOS.map((s) => (
              <div key={s.titulo} className={`${CARD} p-6 flex flex-col gap-3`}>
                <span className="w-12 h-12 rounded-[14px] bg-blue-50 text-blue-700 flex items-center justify-center">
                  <s.icone className="w-6 h-6" />
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  <b className="text-[17px] text-brown">{s.titulo}</b>
                  {s.selo && <span className="rounded-full bg-[#FDF1DC] text-[#8A5300] px-2 py-0.5 text-xs font-bold">{s.selo}</span>}
                </div>
                <p className="text-[15px] leading-6 text-slate-600">{s.texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-4xl mx-auto h-64 sm:h-80 md:h-[400px] rounded-3xl overflow-hidden bg-slate-200 shadow-[0_8px_24px_rgba(58,40,20,.12)]">
          {fotosProfissionais.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt={img.alt}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <button onClick={prevSlide} aria-label="Foto anterior" className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextSlide} aria-label="Próxima foto" className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
