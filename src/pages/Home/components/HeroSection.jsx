import { MessageCircle, Compass } from "lucide-react";
import { Button } from "../../../components/Button";
import videoEspaco from "../../../assets/sobreNos/video-espaco.mp4";

export function HeroSection({ whatsappUrl }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
    >
      {/* VÍDEO DE FUNDO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source src={videoEspaco} type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>

      {/* CAMADA SUAVE SOBRE O VÍDEO */}
      <div className="absolute inset-0 bg-white/35 backdrop-blur-[1px]" />

      {/* GRADIENTE PARA MELHORAR A LEITURA */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-slate-900/40" />

      {/* LEVE TOM AZULADO NAS LATERAIS */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/15 via-transparent to-emerald-900/10" />

      {/* ELEMENTOS DECORATIVOS */}
      <div className="absolute top-32 left-[8%] w-24 h-24 rounded-full bg-blue-300/20 blur-2xl" />
      <div className="absolute bottom-24 right-[10%] w-32 h-32 rounded-full bg-emerald-300/20 blur-3xl" />

      {/* CONTEÚDO */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col items-center text-center">
          {/* CARD PRINCIPAL TRANSPARENTE */}
          <div className="w-full max-w-4xl px-5 py-8 sm:px-10 sm:py-10 rounded-[2rem] bg-white/25 border border-white/40 backdrop-blur-md shadow-2xl shadow-slate-900/10">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-slate-900 drop-shadow-sm">
              Um lugar onde cada detalhe é pensado para o seu filho
              <span className="text-blue-700"> aprender com carinho </span> e
              autonomia.
            </h2>
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
              Um ambiente seguro, estimulante e acolhedor, preparado para
              acompanhar o desenvolvimento, fortalecer habilidades e tornar o
              aprendizado uma experiência mais leve e significativa.
            </p>

            {/* BOTÕES */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600/95 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-sm sm:text-base"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Falar no WhatsApp</span>
              </a>

              <Button
                onClick={() => scrollToSection("sobre")}
                className="w-full sm:w-auto bg-white/35 hover:bg-white/55 text-slate-800 border border-white/60 font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2.5 text-sm sm:text-base backdrop-blur-md shadow-sm"
              >
                <Compass className="w-5 h-5 text-blue-600" />
                <span>Conhecer Nosso Espaço</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* INDICADOR DE SCROLL */}
      <button
        onClick={() => scrollToSection("sobre")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/80 hover:text-white transition"
        aria-label="Ir para a seção Sobre"
      >
        <span className="text-xs font-medium tracking-wide">Saiba mais</span>
        <div className="w-5 h-8 rounded-full border border-white/60 flex justify-center pt-1">
          <div className="w-1 h-2 rounded-full bg-white animate-bounce" />
        </div>
      </button>
    </section>
  );
}
