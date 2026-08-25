import { MessageCircle, Compass } from "lucide-react";
import { Button } from "../../../components/Button";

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
            className="relative h-screen w-full flex items-center justify-center bg-slate-900 text-white pt-20 overflow-hidden"
        >
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1920&auto=format&fit=crop')`
                }}
            />
            <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">
                <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-bold tracking-wide uppercase">
                    Acompanhamento & Reforço Escolar
                </span>

                {/* Título Principal Mais Imponente */}
                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight text-white tracking-tight">
                    Um lugar onde cada detalhe é pensado para o seu filho aprender com carinho e autonomia.
                </h2>

                {/* Parágrafo Maior e Confortável */}
                <p className="text-base sm:text-xl text-slate-200 max-w-3xl mx-auto font-normal leading-relaxed">
                    Oferecemos um ambiente seguro, estimulante e acolhedor para que crianças e jovens desenvolvam o gosto pelos estudos e alcancem excelência escolar.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-900/40 transition flex items-center justify-center gap-2.5 text-sm sm:text-base"
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span>Falar no WhatsApp</span>
                    </a>

                    <Button
                        onClick={() => scrollToSection("sobre")}
                        className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-8 py-4 rounded-xl transition flex items-center justify-center gap-2.5 text-sm sm:text-base backdrop-blur-md"
                    >
                        <Compass className="w-5 h-5 text-blue-300" />
                        <span>Conhecer Nosso Espaço</span>
                    </Button>
                </div>
            </div>
        </section>
    );
}