import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "../../components/Button";
import { useDespesaForm } from "../../hooks/useDespesaForm";
import { PainelLateral } from "../../components/PainelLateral";
import { Campo, inputCls } from "../../components/PaginaForm";
import { Check, Lock } from "lucide-react";

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

export default function CadastroDespesa() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { formData, professores, isLoading, handleChange, handleSubmit, hoje, categorias } =
    useDespesaForm(searchParams);

  const anoAtual = new Date().getFullYear();
  const anos = [anoAtual - 1, anoAtual, anoAtual + 1];

  return (
    <PainelLateral
      titulo="Lançar despesa"
      subtitulo="Salários, materiais, contas e outras saídas."
      voltarPara="/app/lancamentos"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
        <Campo rotulo="Categoria da despesa *">
          <select name="categoria" value={formData.categoria} onChange={handleChange} className={inputCls} required>
            <option value="">Selecione a categoria</option>
            {categorias.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </Campo>

        <div className="grid grid-cols-2 gap-4">
          <Campo rotulo="Valor (R$) *">
            <input type="number" name="valor" value={formData.valor} onChange={handleChange} className={`${inputCls} font-bold text-[#A8322B]`} placeholder="0,00" step="0.01" inputMode="decimal" min="0.01" required />
          </Campo>
          <Campo rotulo="Data do pagamento *">
            <input type="date" name="data_pagamento" value={formData.data_pagamento} onChange={handleChange} max={hoje} className={inputCls} required />
          </Campo>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Campo rotulo="Mês de referência">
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

        <Campo rotulo="Vincular professor (opcional)" dica="Use para salários e adiantamentos.">
          <select name="id_professor" value={formData.id_professor} onChange={handleChange} className={inputCls}>
            <option value="">Sem vínculo</option>
            {professores.map((prof) => (
              <option key={prof.id} value={prof.id}>{prof.nome}</option>
            ))}
          </select>
        </Campo>

        <Campo rotulo="Descrição (gerada automaticamente)" dica="Você pode editar.">
          <textarea name="descricao" value={formData.descricao} onChange={handleChange} className={`${inputCls} py-3 min-h-[80px]`} placeholder="Detalhes da despesa..." />
        </Campo>

        <div className="flex gap-2.5 bg-[#FDF1DC] text-[#8A5300] rounded-xl px-4 py-3.5 text-sm leading-relaxed">
          <Lock className="w-[18px] h-[18px] shrink-0 mt-0.5" />
          <span>Se o mês de referência já estiver fechado, o sistema não permite salvar. Reabra o mês antes.</span>
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-4 border-t border-slate-200">
          <Button type="button" variant="outline" onClick={() => navigate("/app/lancamentos")}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isLoading} className="flex-1">
            {isLoading ? "Salvando…" : <><Check className="w-5 h-5" /> Salvar despesa</>}
          </Button>
        </div>
      </form>
    </PainelLateral>
  );
}
