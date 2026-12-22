import { useEffect, useRef, useState } from "react";
import { Lock, Eye, EyeOff, AlertTriangle } from "lucide-react";
import { Button } from "./Button";

/**
 * Pede a senha de quem está logado antes de uma ação sensível.
 * A senha NÃO é conferida aqui: vai para o servidor em onConfirmar(senha),
 * que deve lançar um erro (com .response.data.message) se estiver errada.
 */
export function ConfirmarSenhaModal({
  aberto,
  titulo,
  descricao,
  textoConfirmar = "Confirmar",
  onConfirmar,
  onCancelar,
}) {
  const [senha, setSenha] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const campo = useRef(null);

  useEffect(() => {
    if (aberto) {
      setSenha("");
      setErro("");
      setMostrar(false);
      setTimeout(() => campo.current?.focus(), 50);
    }
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e) => e.key === "Escape" && !enviando && onCancelar();
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto, enviando, onCancelar]);

  if (!aberto) return null;

  const enviar = async (e) => {
    e.preventDefault();
    if (!senha) {
      setErro("Digite a sua senha.");
      return;
    }
    setEnviando(true);
    setErro("");
    try {
      await onConfirmar(senha);
    } catch (err) {
      setErro(err?.response?.data?.message || "Não foi possível concluir.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2A2118]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-confirmar"
    >
      <form
        onSubmit={enviar}
        className="w-full max-w-md rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(42,33,24,0.25)] flex flex-col gap-5"
      >
        <div className="flex items-center gap-3.5">
          <span className="w-12 h-12 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Lock className="w-6 h-6" />
          </span>
          <div>
            <h2 id="titulo-confirmar" className="text-xl font-extrabold text-brown">
              {titulo}
            </h2>
            {descricao && <p className="text-sm text-slate-500 mt-0.5">{descricao}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="senha-confirmar" className="text-[13px] font-bold text-brown">
            Sua senha
          </label>
          <div className="relative">
            <input
              id="senha-confirmar"
              ref={campo}
              type={mostrar ? "text" : "password"}
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full min-h-11 pl-3.5 pr-12 bg-white border border-slate-300 rounded-[10px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
            />
            <button
              type="button"
              onClick={() => setMostrar(!mostrar)}
              aria-label={mostrar ? "Ocultar senha" : "Mostrar senha"}
              className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center text-slate-500 hover:text-brown"
            >
              {mostrar ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {erro && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-[#FBE7E4] px-3.5 py-3 text-sm font-semibold text-[#A8322B]"
          >
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3 justify-end">
          <Button variant="outline" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={enviando}>
            {textoConfirmar}
          </Button>
        </div>
      </form>
    </div>
  );
}
