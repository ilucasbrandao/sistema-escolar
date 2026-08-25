import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, LayoutDashboard, Menu, X } from "lucide-react";
import { Button } from "../../../components/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Verifica se existe um token salvo no navegador
    const isLogged = !!localStorage.getItem("token");

    const scrollToSection = (id) => {
        setIsMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Define para onde o botão vai mandar o usuário
    const handleAuthAction = () => {
        if (isLogged) {
            navigate("/app");
        } else {
            navigate("/login");
        }
    };

    return (
        <>
            {/* HEADER SUPERIOR (Logo + Links Desktop) */}
            <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 border-b border-slate-100 h-16 sm:h-20 transition-all">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-full flex items-center justify-between">

                    {/* LOGO */}
                    <div
                        onClick={() => scrollToSection("inicio")}
                        className="flex items-center gap-3 cursor-pointer group"
                    >
                        <img
                            src="/src/assets/logo.jpeg"
                            alt="Espaço ao Pé da Letra"
                            className="h-10 sm:h-14 w-auto aspect-square object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />
                        <div>
                            <h1 className="font-bold text-sm sm:text-lg text-slate-800 tracking-wide leading-tight">
                                Espaço ao Pé da Letra
                            </h1>
                        </div>
                    </div>

                    {/* MENU DESKTOP */}
                    <nav className="hidden md:flex items-center gap-8 text-md font-medium text-slate-500">
                        <button onClick={() => scrollToSection("inicio")} className="hover:text-blue-600 transition-colors">
                            Início
                        </button>
                        <button onClick={() => scrollToSection("sobre")} className="hover:text-blue-600 transition-colors">
                            Sobre Nós
                        </button>
                        <button onClick={() => scrollToSection("servicos")} className="hover:text-blue-600 transition-colors">
                            Serviços
                        </button>
                        <button onClick={() => scrollToSection("contato")} className="hover:text-blue-600 transition-colors">
                            Contato
                        </button>
                    </nav>

                    {/* BOTÃO DINÂMICO DE ACESSO */}
                    <Button
                        variant="neutra"
                        size="md"
                        onClick={handleAuthAction}
                        className="hidden md:inline-flex"
                    >
                        {isLogged ? (
                            <>
                                <LayoutDashboard className="w-4 h-4 text-pink-600" />
                                <span>Acessar Painel</span>
                            </>
                        ) : (
                            <>
                                <LogIn className="w-4 h-4 text-blue-400" />
                                <span>Acessar Sistema</span>
                            </>
                        )}
                    </Button>

                </div>
            </header>

            {/* ÍCONE FLUTUANTE */}
            <div className="fixed bottom-6 right-5 z-50 md:hidden">
                <button
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white px-4 py-3 rounded-full shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all duration-250 border border-blue-400/20 font-medium text-xs tracking-wide"
                    aria-label="Menu de navegação"
                >
                    {isMobileMenuOpen ? (
                        <>
                            <X className="w-4 h-4" />
                            <span>Fechar</span>
                        </>
                    ) : (
                        <>
                            <Menu className="w-4 h-4" />
                            <span>Menu</span>
                        </>
                    )}
                </button>
            </div>

            {/* CAIXA DE MENU COMPACTA */}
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