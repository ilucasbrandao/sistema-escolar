import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, LayoutDashboard, Menu, X } from "lucide-react";
import { Button } from "../../../components/Button";
import { MobileMenu } from "./MobileMenu";
import logo from "../../../assets/logo.jpeg";

const LINKS = [
  { id: "sobre", rotulo: "Sobre" },
  { id: "servicos", rotulo: "Metodologia" },
  { id: "contato", rotulo: "Onde estamos" },
];

export function Header() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Verifica se existe um token salvo no navegador
  const isLogged = !!localStorage.getItem("token");

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAuthAction = () => navigate(isLogged ? "/app" : "/login");

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-200 h-16 sm:h-[76px]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 h-full flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => scrollToSection("inicio")}
            className="flex items-center gap-3 min-w-0"
            aria-label="Voltar ao início"
          >
            <img
              src={logo}
              alt=""
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-cover shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="font-extrabold text-[15px] sm:text-lg text-brown truncate">
              Espaço Ao Pé da Letra
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-brown">
            {LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollToSection(l.id)} className="hover:text-blue-600 transition-colors">
                {l.rotulo}
              </button>
            ))}
          </nav>

          <Button onClick={handleAuthAction} className="hidden md:inline-flex">
            {isLogged ? <LayoutDashboard className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            <span>Área do aluno e professor</span>
          </Button>
        </div>
      </header>

      {/* Botão flutuante (celular) */}
      <div className="fixed bottom-6 right-5 z-50 md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white px-5 min-h-12 rounded-full shadow-lg flex items-center gap-2 transition font-bold text-sm"
          aria-label="Menu de navegação"
        >
          {isMobileMenuOpen ? <><X className="w-4 h-4" /><span>Fechar</span></> : <><Menu className="w-4 h-4" /><span>Menu</span></>}
        </button>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigateSection={scrollToSection}
        isLogged={isLogged}
        onAuthAction={handleAuthAction}
      />
    </>
  );
}
