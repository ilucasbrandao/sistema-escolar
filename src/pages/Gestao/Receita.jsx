import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "../../components/Button";
import { useReceitaForm } from "../../hooks/useReceitaForm";
import { PainelLateral } from "../../components/PainelLateral";
import { Campo, inputCls } from "../../components/PaginaForm";
import { formatarParaBRL } from "../../utils/format";
import { Check } from "lucide-react";

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

export default function CadastroReceita() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { formData, alunos, isLoading, handleChange, handleSubmit, hojeISO } =
    useReceitaForm(searchParams);

  const aluno = alunos.find((a) => String(a.id) === String(formData.id_aluno));
  const anoAtual = new Date().getFullYear();
  const anos = [anoAtual - 1, anoAtual, anoAtual + 1];

  return (
    <PainelLateral
      titulo="Lançar mensalidade"
      subtitulo="Escolha o aluno e confirme o valor recebido."
      voltarPara="/app/lancamentos"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
        <Campo rotulo="Aluno *">
          <select name="id_aluno" value={formData.id_aluno} onChange={handleChange} className={inputCls} required>
            <option value="">Selecione um aluno ativo</option>
            {alunos.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nome}{a.serie ? ` · ${a.serie}` : ""}
              </option>
            ))}
          </select>
        </Campo>

        <div className="grid grid-cols-2 gap-4">
          <Campo rotulo="Competência (mês)">
            <select name="mes_referencia" value={formData.mes_referencia} onChange={handleChange} className={inputCls}>
              {MESES.map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </Campo>
          <Campo rotulo="Ano">
            <select name="ano_referencia" value={formData.ano_referencia} onChange={handleChange} className={inputCls}>
              {anos.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </Campo>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Campo rotulo="Valor recebido (R$) *">
            <input type="number" name="valor" value={formData.valor} onChange={handleChange} className={`${inputCls} font-bold text-[#1F7A52]`} step="0.01" inputMode="decimal" min="0.01" required />
          </Campo>
          <Campo rotulo="Data do pagamento *">
            <input type="date" name="data_pagamento" value={formData.data_pagamento} onChange={handleChange} max={hojeISO} className={inputCls} required />
          </Campo>
        </div>

        {aluno?.dia_vencimento && (
          <div className="bg-blue-50 rounded-xl px-4 py-3.5 text-sm leading-relaxed text-blue-700">
            <b>Vencimento:</b> todo dia {aluno.dia_vencimento}
            {aluno.valor_mensalidade ? ` · mensalidade de ${formatarParaBRL(aluno.valor_mensalidade)}` : ""}.
            <br />
            Há tolerância de 3 dias antes de contar como atraso.
          </div>
        )}

        <Campo rotulo="Descrição (gerada automaticamente)" dica="Você pode editar.">
          <textarea name="descricao" value={formData.descricao} onChange={handleChange} className={`${inputCls} py-3 min-h-[80px]`} />
        </Campo>

        <div className="mt-auto flex flex-wrap gap-3 pt-4 border-t border-slate-200">
          <Button type="button" variant="outline" onClick={() => navigate("/app/lancamentos")}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? "Salvando…" : <><Check className="w-5 h-5" /> Confirmar recebimento</>}
          </Button>
        </div>
      </form>
    </PainelLateral>
  );
}
