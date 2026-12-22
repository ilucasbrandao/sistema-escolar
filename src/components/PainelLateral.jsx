import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

/** Painel lateral sobre o conteúdo (como nos mockups de lançamento) */
export function PainelLateral({ titulo, subtitulo, voltarPara, children }) {
  const navigate = useNavigate();
  const fechar = () => navigate(voltarPara);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2A2118]/45" onClick={fechar}>
      <aside
        role="dialog"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[520px] bg-white h-full overflow-y-auto p-6 sm:p-8 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-brown leading-tight">{titulo}</h1>
            {subtitulo && <p className="text-sm text-slate-500 mt-1">{subtitulo}</p>}
          </div>
          <button
            type="button"
            onClick={fechar}
            aria-label="Fechar"
            className="h-11 w-11 shrink-0 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
