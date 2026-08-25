import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { SobreNos } from "./components/SobreNos";
import { Servicos } from "./components/Servicos";
import { Localizacao } from "./components/Localizacao";
import { Footer } from "./components/Footer";

export function HomeInstitucional() {
    const whatsappUrl = "https://wa.me/5588996357664?text=" + encodeURIComponent(
        "Olá! Gostaria de agendar uma visita e saber mais informações sobre as matrículas no Espaço ao Pé da Letra."
    );

    return (
        <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-700">
            <Header />
            <HeroSection whatsappUrl={whatsappUrl} />
            <SobreNos />
            <Servicos />
            <Localizacao whatsappUrl={whatsappUrl} />
            <Footer />
        </div>
    );
}