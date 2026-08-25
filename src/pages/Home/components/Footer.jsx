import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react"; // Novo ícone focado em educação

export function Footer() {
    const navigate = useNavigate();

    return (
        <footer className="bg-slate-950 text-slate-400 py-8 md:py-10 mt-auto border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-center md:text-left">

                {/* Logo e Nome da Marca */}
                <div className="flex flex-col sm:flex-row items-center gap-3 text-white font-semibold group">
                    <img
                        src="src/assets/logoMarcaSemFundo.png"
                        alt="Espaço ao Pé da Letra"
                        className="h-14 w-auto aspect-square object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <span className="text-sm tracking-wide">Espaço ao Pé da Letra</span>
                </div>

                {/* Direitos Autorais */}
                <p className="text-xs md:text-sm order-3 md:order-none text-slate-500">
                    &copy; {new Date().getFullYear()} Espaço ao Pé da Letra. Todos os direitos reservados.
                </p>

                {/* Botão de Acesso Estilizado e Delicado */}
                <button
                    onClick={() => navigate("/login")}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-blue-400 hover:text-blue-300 bg-blue-500/5 hover:bg-blue-500/10 border border-blue-500/20 hover:border-blue-500/40 rounded-full transition-all duration-200"
                >
                    <GraduationCap className="w-3.5 h-3.5 text-blue-400/80" />
                    <span>Área de Acesso do Sistema</span>
                </button>
            </div>
        </footer>
    );
}
