import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

export const inputCls =
  "w-full min-h-11 px-3.5 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition disabled:bg-slate-50 disabled:text-slate-400";

export function Breadcrumb({ itens }) {
  const navigate = useNavigate();
  return (
    <nav className="text-sm font-semibold text-slate-500 mb-3 flex flex-wrap items-center gap-1.5">
      {itens.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          {item.to ? (
            <button type="button" onClick={() => navigate(item.to)} className="hover:text-blue-600">
              {item.rotulo}
            </button>
          ) : (
            <span className="text-slate-800">{item.rotulo}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Secao({ titulo, subtitulo, children }) {
  return (
    <section className={`${CARD} p-5 sm:p-6`}>
      <h2 className="text-lg font-extrabold text-brown">{titulo}</h2>
      {subtitulo && <p className="text-sm text-slate-500 mt-0.5">{subtitulo}</p>}
      <div className="mt-5 flex flex-col gap-5">{children}</div>
    </section>
  );
}

export function Linha({ children }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 [&>*:only-child]:sm:col-span-2">{children}</div>;
}

export function Campo({ rotulo, dica, children, className = "" }) {
  return (
    <label className={`flex flex-col gap-1.5 min-w-0 ${className}`}>
      <span className="text-[13px] font-bold text-brown">{rotulo}</span>
      {children}
      {dica && <span className="text-xs text-slate-500">{dica}</span>}
    </label>
  );
}

/** Duas colunas: formulário à esquerda, resumo/ações à direita (como nos mockups) */
export function LayoutForm({ lateral, children, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col lg:flex-row gap-5 items-start">
      <div className="w-full lg:flex-[2] min-w-0 flex flex-col gap-5">{children}</div>
      <aside className={`${CARD} w-full lg:flex-1 lg:max-w-sm p-5 sm:p-6 lg:sticky lg:top-4 flex flex-col gap-4`}>
        {lateral}
      </aside>
    </form>
  );
}

export function Voltar({ para, texto = "Voltar" }) {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate(para)} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800">
      <ChevronLeft className="w-4 h-4" /> {texto}
    </button>
  );
}

export function LinhaInfo({ rotulo, children }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-slate-100 last:border-0 text-sm">
      <span className="text-slate-500">{rotulo}</span>
      <span className="font-bold text-slate-800 text-right">{children}</span>
    </div>
  );
}
