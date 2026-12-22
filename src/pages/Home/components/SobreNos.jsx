import { useState, useEffect } from "react";
import { Heart, ShieldCheck, Target, ChevronLeft, ChevronRight } from "lucide-react";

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

const VALORES = [
  { icone: Heart, titulo: "Acolhimento", texto: "Ambiente seguro e afetivo, onde a criança se sente em casa." },
  { icone: Target, titulo: "Foco individual", texto: "Atenção ao ritmo e às necessidades de cada aluno." },
  { icone: ShieldCheck, titulo: "Confiança", texto: "Famílias acompanham a evolução e falam direto com a equipe." },
];

export function SobreNos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevSlide = () => setCurrentIndex((p) => (p === 0 ? images.length - 1 : p - 1));
  const nextSlide = () => setCurrentIndex((p) => (p === images.length - 1 ? 0 : p + 1));

  useEffect(() => {
    const timer = setInterval(() => setCurrentIndex((p) => (p === images.length - 1 ? 0 : p + 1)), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="sobre" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 flex flex-col gap-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl leading-tight font-extrabold text-brown">Uma rotina leve e acolhedora</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            O Espaço ao Pé da Letra nasceu do desejo de transformar o momento dos estudos em uma experiência mais leve, produtiva e acolhedora. Cada aluno tem o seu ritmo, e nossa equipe acompanha de perto: tarefas, preparação para provas e desenvolvimento da autonomia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VALORES.map((v) => (
            <div key={v.titulo} className="bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] p-6 flex flex-col gap-3">
              <span className="w-12 h-12 rounded-[14px] bg-blue-50 text-blue-700 flex items-center justify-center">
                <v.icone className="w-6 h-6" />
              </span>
              <b className="text-[19px] text-brown">{v.titulo}</b>
              <span className="text-[15px] leading-6 text-slate-600">{v.texto}</span>
            </div>
          ))}
        </div>

        <div className="relative w-full max-w-4xl mx-auto h-[300px] sm:h-[420px] rounded-3xl overflow-hidden bg-slate-100 shadow-[0_8px_24px_rgba(58,40,20,.12)] group">
          {images.map((img, index) => (
            <img
              key={index}
              src={img.url}
              alt={img.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <button onClick={prevSlide} aria-label="Imagem anterior" className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextSlide} aria-label="Próxima imagem" className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white">
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-2 rounded-full bg-white/80">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir para foto ${index + 1}`}
                className={`h-1.5 rounded-full transition-all ${index === currentIndex ? "w-6 bg-blue-500" : "w-1.5 bg-slate-400"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
