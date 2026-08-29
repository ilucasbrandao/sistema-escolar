import { useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";

// Importação da imagem para funcionamento no Build
import logoMarca from "../../../assets/logoMarcaSemFundo.png";

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-slate-900/90 backdrop-blur-md text-slate-400 py-8 md:py-10 mt-auto border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-center md:text-left">
        {/* Logo e Nome da Marca */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-white font-bold group">
          <img
            src={logoMarca}
            alt="Espaço ao Pé da Letra"
            className="h-12 w-12 object-cover rounded-full border border-slate-700 transition-transform duration-300 group-hover:scale-105 bg-slate-900 shadow-md"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="text-sm tracking-wide font-extrabold text-slate-200">
            Espaço ao Pé da Letra
          </span>
        </div>

        {/* Direitos Autorais */}
        <p className="text-xs md:text-sm order-3 md:order-none text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} Espaço ao Pé da Letra. Todos os
          direitos reservados.
        </p>

        {/* Botão de Acesso Estilizado */}
        <button
          onClick={() => navigate("/login")}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-full transition-all duration-200 shadow-sm active:scale-[0.98]"
        >
          <GraduationCap className="w-4 h-4 text-blue-400" />
          <span>Área do Aluno / Professor</span>
        </button>
      </div>
    </footer>
  );
}
