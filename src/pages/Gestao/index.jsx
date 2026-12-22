import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import api from "../../services/api";
import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";
import { ConfirmarSenhaModal } from "../../components/ConfirmarSenhaModal";
import {
  ChevronLeftIcon,
  ChevronRight,
  ArrowUpCircle,
  ArrowDownCircle,
  Wallet,
  Search,
  Filter,
  Lock,
  Plus,
  Download,
} from "lucide-react";
import { formatarParaBRL } from "../../utils/format";
import * as XLSX from "xlsx";

const POR_PAGINA = 10;
const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

const SummaryCard = ({ title, sub, value, type, icon: Icon }) => {
  const tons = {
    receita: "bg-[#E3F4EA] text-[#1F7A52]",
    despesa: "bg-[#FBE7E4] text-[#A8322B]",
    saldo:
      value >= 0 ? "bg-blue-50 text-blue-700" : "bg-[#FDF1DC] text-[#8A5300]",
  };
  return (
    <div className={`${CARD} p-5 flex flex-col gap-3 min-w-0`}>
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-slate-500">{title}</p>
        <span
          className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${tons[type] || tons.saldo}`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </span>
      </div>
      <h3 className="text-[26px] sm:text-[28px] leading-tight font-extrabold text-slate-800 tabular-nums">
        {formatarParaBRL(value)}
      </h3>
      <p className="text-sm text-slate-500">{sub}</p>
    </div>
  );
};

const Chip = ({ tipo }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
      tipo === "receita"
        ? "bg-[#E3F4EA] text-[#1F7A52]"
        : "bg-[#FBE7E4] text-[#A8322B]"
    }`}
  >
    {tipo}
  </span>
);

export function Lancamentos() {
  const navigate = useNavigate();
  const [mes, setMes] = useState(dayjs().startOf("month"));
  const [lancamentos, setLancamentos] = useState([]);
  const [resumo, setResumo] = useState({
    total_receitas: 0,
    total_despesas: 0,
    saldo: 0,
  });
  const [fechamento, setFechamento] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [tipo, setTipo] = useState("todos");
  const [pagina, setPagina] = useState(1);
  const [reabrindo, setReabrindo] = useState(false);
  const [dataIni, setDataIni] = useState("");
  const [dataFim, setDataFim] = useState("");

  const carregar = useCallback(async () => {
    setLoading(true);
    const inicio = dataIni || mes.startOf("month").format("YYYY-MM-DD");
    const fim = dataFim || mes.endOf("month").format("YYYY-MM-DD");
    try {
      const [ext, caixa] = await Promise.all([
        api.get("/lancamentos", { params: { inicio, fim } }),
        api.get("/fechar-caixa-mes", {
          params: { mes: mes.month() + 1, ano: mes.year() },
        }),
      ]);
      setLancamentos(ext.data.lancamentos);
      setResumo(ext.data.resumo);
      setFechamento(caixa.data.fechado ? caixa.data.fechamento : null);
    } catch (error) {
      console.error("Erro:", error);
      toast.error(
        error.response?.data?.message || "Não foi possível carregar o extrato.",
      );
    } finally {
      setLoading(false);
    }
  }, [mes, dataIni, dataFim]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  useEffect(() => setPagina(1), [mes, searchTerm, tipo, dataIni, dataFim]);

  // Ao trocar de mês, o período volta a ser o mês inteiro
  useEffect(() => {
    setDataIni("");
    setDataFim("");
  }, [mes]);

  const exportar = () => {
    if (!filtrados.length) {
      toast.info("Não há lançamentos para exportar.");
      return;
    }
    const linhas = filtrados.map((l) => ({
      Data: dayjs(l.data).format("DD/MM/YYYY"),
      Tipo: l.tipo === "receita" ? "Entrada" : "Saída",
      Descrição: l.descricao || "",
      "Aluno / Professor":
        l.tipo === "receita" ? l.nome_aluno || "" : l.nome_professor || "",
      Valor: l.tipo === "receita" ? Number(l.valor) : -Number(l.valor),
    }));
    const ws = XLSX.utils.json_to_sheet(linhas);
    ws["!cols"] = [14, 10, 35, 30, 14].map((wch) => ({ wch }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Financeiro");
    XLSX.writeFile(wb, `Financeiro_${mes.format("MM-YYYY")}.xlsx`);
    toast.success("Planilha baixada.");
  };

  const reabrirMes = async (senha) => {
    await api.delete("/fechar-caixa-mes", {
      params: { mes: mes.month() + 1, ano: mes.year() },
      data: { senha },
    });
    setReabrindo(false);
    toast.success("Mês reaberto.");
    carregar();
  };

  const filtrados = useMemo(() => {
    const termo = searchTerm.trim().toLowerCase();
    return lancamentos
      .filter((l) => tipo === "todos" || l.tipo === tipo)
      .filter(
        (l) =>
          !termo ||
          (l.descricao || "").toLowerCase().includes(termo) ||
          (l.nome_aluno || "").toLowerCase().includes(termo) ||
          (l.nome_professor || "").toLowerCase().includes(termo),
      )
      .sort((a, b) => dayjs(b.data).diff(dayjs(a.data)));
  }, [lancamentos, searchTerm, tipo]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const visiveis = filtrados.slice(
    (pagina - 1) * POR_PAGINA,
    pagina * POR_PAGINA,
  );

  // ids vêm como "rec_12" (mensalidade) ou "des_7" (despesa)
  const abrirDetalhe = (l) => {
    const [prefixo, id] = String(l.id).split("_");
    if (!id) return;
    navigate(
      `/app/lancamentos/${prefixo === "rec" ? "receitas" : "despesas"}/${id}`,
    );
  };

  const participante = (l) =>
    l.tipo === "receita"
      ? l.nome_aluno || (
          <span className="text-slate-400 italic">Aluno não identificado</span>
        )
      : l.nome_professor || (
          <span className="text-slate-400">Despesa geral</span>
        );

  const nomeMes = mes.locale("pt-br").format("MMMM YYYY");
  const mesFechado = !!fechamento;

  return (
    <Container>
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <Title level={1} className="!mb-0">
            Financeiro
          </Title>
          <p className="text-sm text-slate-500 mt-1">
            Extrato por data de pagamento, separado por competência.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Button variant="outline" onClick={() => navigate("despesas")}>
            <Plus className="w-5 h-5" /> Lançar despesa
          </Button>
          <Button onClick={() => navigate("receitas")}>
            <Plus className="w-5 h-5" /> Lançar mensalidade
          </Button>
        </div>
      </div>

      {/* Mês */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => setMes((m) => m.subtract(1, "month"))}
          aria-label="Mês anterior"
          className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
        <b className="min-w-[160px] text-center text-lg text-brown capitalize">
          {nomeMes}
        </b>
        <button
          type="button"
          onClick={() => setMes((m) => m.add(1, "month"))}
          aria-label="Próximo mês"
          className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        {mesFechado && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200 text-brown">
            Mês fechado
          </span>
        )}
      </div>

      {/* Aviso de mês fechado */}
      {mesFechado && (
        <div className="flex flex-wrap items-center gap-3 bg-slate-200/70 rounded-xl px-4 py-3.5 mb-5 text-brown">
          <Lock className="w-5 h-5 shrink-0" />
          <p className="flex-1 min-w-[240px] text-[15px]">
            <b className="capitalize">
              {mes.locale("pt-br").format("MMMM")} está fechado.
            </b>{" "}
            {fechamento.usuario
              ? `Fechado por ${fechamento.usuario}`
              : "Fechado"}
            {fechamento.data_fechamento
              ? ` em ${dayjs(fechamento.data_fechamento).format("DD/MM")}.`
              : "."}{" "}
            Lançamentos deste mês não podem ser criados, editados ou apagados.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setReabrindo(true)}
          >
            <Lock className="w-4 h-4" /> Reabrir mês
          </Button>
        </div>
      )}

      {/* Totais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <SummaryCard
          title="Entradas"
          sub="Mensalidades recebidas"
          value={resumo.total_receitas}
          type="receita"
          icon={ArrowUpCircle}
        />
        <SummaryCard
          title="Saídas"
          sub="Salários e despesas"
          value={resumo.total_despesas}
          type="despesa"
          icon={ArrowDownCircle}
        />
        <SummaryCard
          title={mesFechado ? "Saldo final" : "Saldo do mês"}
          sub={
            mesFechado ? "Registrado no fechamento" : "Entradas menos saídas"
          }
          value={mesFechado ? fechamento.saldo_final : resumo.saldo}
          type="saldo"
          icon={Wallet}
        />
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[260px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar por aluno, professor ou descrição"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 min-h-11 bg-white border border-slate-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 text-[15px]"
          />
        </div>
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          aria-label="Filtrar por tipo"
          className="min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        >
          <option value="todos">Todos os tipos</option>
          <option value="receita">Entradas</option>
          <option value="despesa">Saídas</option>
        </select>
        <div className="flex items-center gap-2">
          <input
            type="date"
            aria-label="Data inicial"
            value={dataIni || mes.startOf("month").format("YYYY-MM-DD")}
            onChange={(e) => setDataIni(e.target.value)}
            className="min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
          <span className="text-slate-500 text-sm">a</span>
          <input
            type="date"
            aria-label="Data final"
            value={dataFim || mes.endOf("month").format("YYYY-MM-DD")}
            onChange={(e) => setDataFim(e.target.value)}
            className="min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
        </div>
        <Button variant="outline" onClick={exportar}>
          <Download className="w-5 h-5" /> Exportar
        </Button>
      </div>

      {/* Lista */}
      <section className={`${CARD} overflow-hidden`}>
        {loading ? (
          <p className="px-6 py-12 text-center text-slate-400 animate-pulse">
            Carregando movimentações…
          </p>
        ) : visiveis.length === 0 ? (
          <div className="px-6 py-12 flex flex-col items-center gap-3 text-slate-500">
            <span className="p-3 bg-slate-100 rounded-full">
              <Filter className="w-6 h-6 text-slate-400" />
            </span>
            Nenhum lançamento encontrado neste mês.
          </div>
        ) : (
          <>
            {/* Computador */}
            <table className="hidden md:table w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-500 uppercase font-bold text-xs border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5 w-32">Data</th>
                  <th className="px-5 py-3.5">Descrição</th>
                  <th className="px-5 py-3.5">Origem / destino</th>
                  <th className="px-5 py-3.5 text-right">Valor</th>
                  <th className="px-5 py-3.5 text-center w-28">Tipo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visiveis.map((l) => (
                  <tr
                    key={l.id}
                    onClick={() => abrirDetalhe(l)}
                    onKeyDown={(e) => e.key === "Enter" && abrirDetalhe(l)}
                    tabIndex={0}
                    className="hover:bg-slate-50 transition cursor-pointer focus:outline-none focus:bg-slate-50"
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-500">
                      {dayjs(l.data).format("DD/MM/YYYY")}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">
                      {l.descricao || "Sem descrição"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {participante(l)}
                    </td>
                    <td
                      className={`px-5 py-3.5 text-right font-bold tabular-nums ${l.tipo === "receita" ? "text-[#1F7A52]" : "text-[#A8322B]"}`}
                    >
                      {l.tipo === "receita" ? "+ " : "− "}
                      {formatarParaBRL(l.valor)}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <Chip tipo={l.tipo} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Celular */}
            <ul className="md:hidden divide-y divide-slate-100">
              {visiveis.map((l) => (
                <li
                  key={l.id}
                  onClick={() => abrirDetalhe(l)}
                  className="flex items-center gap-3 px-4 py-3.5 cursor-pointer active:bg-slate-50"
                >
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <span className="font-bold text-slate-800 truncate">
                      {l.descricao || "Sem descrição"}
                    </span>
                    <span className="text-sm text-slate-500 truncate">
                      {participante(l)}
                    </span>
                    <span className="text-sm text-slate-500">
                      {dayjs(l.data).format("DD/MM/YYYY")}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`font-extrabold tabular-nums ${l.tipo === "receita" ? "text-[#1F7A52]" : "text-[#A8322B]"}`}
                    >
                      {l.tipo === "receita" ? "+ " : "− "}
                      {formatarParaBRL(l.valor)}
                    </span>
                    <Chip tipo={l.tipo} />
                  </div>
                </li>
              ))}
            </ul>

            {/* Paginação */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
              <span>
                {visiveis.length} de {filtrados.length} lançamentos
              </span>
              {totalPaginas > 1 && (
                <span className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagina === 1}
                    onClick={() => setPagina((p) => p - 1)}
                  >
                    Anterior
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagina === totalPaginas}
                    onClick={() => setPagina((p) => p + 1)}
                  >
                    Próxima
                  </Button>
                </span>
              )}
            </div>
          </>
        )}
      </section>

      <ConfirmarSenhaModal
        aberto={reabrindo}
        titulo={`Reabrir ${nomeMes}?`}
        descricao="Com o mês reaberto, lançamentos podem ser criados, editados e apagados. Digite sua senha para confirmar."
        textoConfirmar="Reabrir mês"
        onConfirmar={reabrirMes}
        onCancelar={() => setReabrindo(false)}
      />
    </Container>
  );
}
