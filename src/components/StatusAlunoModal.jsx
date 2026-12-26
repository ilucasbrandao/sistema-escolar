import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Button } from "./Button";

const CAMPO =
  "w-full min-h-11 px-3.5 bg-white border border-slate-300 rounded-[10px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500";

export const MOTIVOS_SAIDA = [
  { valor: "fim_ano_letivo", rotulo: "Fim do ano letivo" },
  { valor: "desistencia", rotulo: "Desistência" },
  { valor: "outro", rotulo: "Outro motivo" },
];

/**
 * Inativar (data de saída + motivo) ou reativar (nova data de início, valor e dia de vencimento).
 * onConfirmar recebe os dados extras do PATCH /alunos/:id/status.
 */
export function StatusAlunoModal({ aberto, aluno, carregando = false, onConfirmar, onCancelar }) {
  const inativando = aluno?.status !== "inativo";
  const [data, setData] = useState("");
  const [motivo, setMotivo] = useState("desistencia");
  const [valor, setValor] = useState("");
  const [dia, setDia] = useState("");

  useEffect(() => {
    if (!aberto || !aluno) return;
    const hoje = dayjs().format("YYYY-MM-DD");
    setData(hoje);
    setMotivo("desistencia");
    setValor(aluno.valor_mensalidade != null ? String(Number(aluno.valor_mensalidade)) : "");
    setDia(String(dayjs(hoje).date()));
  }, [aberto, aluno]);

  if (!aberto || !aluno) return null;

  const enviar = (e) => {
    e.preventDefault();
    if (!data) return;
    if (inativando) onConfirmar({ data_fim: data, motivo_saida: motivo });
    else
      onConfirmar({
        data_inicio: data,
        ...(valor !== "" ? { valor_mensalidade: Number(valor) } : {}),
        ...(dia ? { dia_vencimento: Number(dia) } : {}),
      });
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      onKeyDown={(e) => e.key === "Escape" && onCancelar()}
    >
      <form
        onSubmit={enviar}
        className="w-full max-w-md rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(42,33,24,0.25)] flex flex-col gap-4"
      >
        <h3 className="text-xl font-extrabold text-brown">
          {inativando ? `Inativar ${aluno.nome}?` : `Reativar ${aluno.nome}?`}
        </h3>
        <p className="text-[15px] text-slate-600 leading-relaxed">
          {inativando
            ? "O aluno sai da lista de ativos e deixa de ser cobrado a partir da data de saída. Mensalidades, pareceres e demais dados continuam guardados."
            : "Abre um novo ano letivo para o aluno. A primeira mensalidade vence na data de início, e as próximas no dia de vencimento escolhido."}
        </p>

        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
          {inativando ? "Último dia do aluno" : "Data de início"}
          <input type="date" required value={data} onChange={(e) => setData(e.target.value)} className={CAMPO} />
        </label>

        {inativando ? (
          <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
            Motivo
            <select value={motivo} onChange={(e) => setMotivo(e.target.value)} className={CAMPO}>
              {MOTIVOS_SAIDA.map((m) => (
                <option key={m.valor} value={m.valor}>{m.rotulo}</option>
              ))}
            </select>
          </label>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
              Mensalidade (R$)
              <input type="number" min="0" step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} className={CAMPO} />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
              Dia de vencimento
              <input type="number" min="1" max="31" value={dia} onChange={(e) => setDia(e.target.value)} className={CAMPO} />
            </label>
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-1">
          <Button variant="outline" onClick={onCancelar} disabled={carregando}>Cancelar</Button>
          <Button type="submit" variant={inativando ? "primary" : "success"} isLoading={carregando}>
            {inativando ? "Inativar" : "Reativar"}
          </Button>
        </div>
      </form>
    </div>
  );
}
