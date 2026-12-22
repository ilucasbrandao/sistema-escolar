import { MessageCircle } from "lucide-react";
import { Button } from "../../../components/Button";
import videoEspaco from "../../../assets/sobreNos/video-espaco.mp4";

export function HeroSection({ whatsappUrl }) {
  const irPara = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="inicio" className="bg-slate-50 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="flex flex-col gap-6">
          <span className="self-start inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-[13px] font-bold">
            Reforço escolar em Itapipoca
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] font-extrabold text-brown">
            Um lugar para aprender <span className="text-blue-500">com carinho</span>
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-slate-600 max-w-xl">
            Acompanhamento psicopedagógico e reforço escolar, no ritmo de cada criança, com uma equipe que conhece cada aluno pelo nome.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" /> Falar no WhatsApp
              </Button>
            </a>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" onClick={() => irPara("sobre")}>
              Conhecer nosso espaço
            </Button>
          </div>
          <div className="pt-2 text-sm text-slate-500">
            <b className="block text-2xl text-brown">Infantil ao 9º ano</b>
            etapas atendidas
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-[0_8px_24px_rgba(58,40,20,.12)] bg-slate-200 aspect-[4/3] lg:aspect-auto lg:h-[460px]">
          <video autoPlay loop muted playsInline preload="auto" className="w-full h-full object-cover">
            <source src={videoEspaco} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
