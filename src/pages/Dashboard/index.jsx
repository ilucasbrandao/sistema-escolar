import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { toast } from "react-toastify";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  CheckCircle2,
  Wallet,
  TrendingUp,
  TrendingDown,
  Users,
  CalendarOff,
  Cake,
  MessageCircle,
} from "lucide-react";

import api from "../../services/api";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { formatarParaBRL } from "../../utils/format";
import { ConfirmarSenhaModal } from "../../components/ConfirmarSenhaModal";

dayjs.extend(utc);

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const POR_PAGINA = 10;
const CORES_TURNO = ["#1F7A8C", "#4AA3B8", "#C9A77A", "#9C8F7E"];

const TONS = {
  ok: "bg-[#E3F4EA] text-[#1F7A52]",
  bad: "bg-[#FBE7E4] text-[#A8322B]",
  warn: "bg-[#FDF1DC] text-[#8A5300]",
  info: "bg-blue-50 text-blue-700",
  mute: "bg-slate-100 text-slate-600",
};

const Chip = ({ tom = "mute", children }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[13px] font-bold whitespace-nowrap ${TONS[tom]}`}>
    {children}
  </span>
);

const KPICard = ({ titulo, valor, sub, icon: Icon, tom }) => (
  <div className={`${CARD} p-5 flex items-start justify-between gap-3`}>
    <div className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{titulo}</p>
      <p className="text-[28px] leading-tight font-extrabold text-brown mt-1 tabular-nums">{valor}</p>
      {sub && <p className="text-sm text-slate-500 mt-0.5">{sub}</p>}
    </div>
    <span className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${TONS[tom]}`}>
      <Icon className="w-5 h-5" />
    </span>
  </div>
);

export function Dashboard() {
  const navigate = useNavigate();

  const [ano, setAno] = useState(dayjs().year());
  const [mes, setMes] = useState(dayjs().month() + 1);

  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pedindoSenha, setPedindoSenha] = useState(false);
  const [pagina, setPagina] = useState(1);

  const carregarDashboard = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/dashboard", { params: { mes, ano } });
      setDados(data);
    } catch (error) {
      console.error("Erro:", error);
      toast.error(error.response?.data?.message || "Não foi possível carregar o dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDashboard();
    setPagina(1);
  }, [mes, ano]);

  const alterarMes = (delta) => {
    const novo = dayjs(`${ano}-${mes}-01`).add(delta, "month");
    setMes(novo.month() + 1);
    setAno(novo.year());
  };

  // A senha é conferida pelo servidor (não fica nada escrito no código do site)
  const fecharCaixa = async (senha) => {
    const { data } = await api.post("/fechar-caixa-mes", { senha, mes, ano });
    setPedindoSenha(false);
    toast.success(`Mês fechado! Saldo: ${formatarParaBRL(data.fechamento.saldo_final)}`);
    carregarDashboard();
  };

  const cobrar = (aluno) => {
    if (!aluno.telefone) {
      toast.warn("Este aluno não tem telefone cadastrado.");
      return;
    }
    const fone = aluno.telefone.replace(/\D/g, "");
    const venc = aluno.vencimento ? dayjs(String(aluno.vencimento).split("T")[0]).format("DD/MM") : "";
    const texto = `Olá! Tudo bem? Passando para lembrar da mensalidade de *${aluno.nome}*, no valor de *${formatarParaBRL(aluno.valor_mensalidade)}*${venc ? `, com vencimento em ${venc}` : ""}. Se já pagou, desconsidere. Qualquer dúvida, estamos à disposição.\n\n*Espaço Ao Pé da Letra*`;
    window.open(`https://wa.me/55${fone}?text=${encodeURIComponent(texto)}`, "_blank");
  };

  const inadimplentes = dados?.inadimplentes || [];
  const totalPaginas = Math.max(1, Math.ceil(inadimplentes.length / POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicio = (paginaAtual - 1) * POR_PAGINA;
  const visiveis = inadimplentes.slice(inicio, inicio + POR_PAGINA);

  const dadosFinanceiros = useMemo(
    () =>
      dados
        ? [
            { name: "Receitas", Previsto: dados.saldo_previsto_mensalidades || 0, Realizado: dados.total_receitas || 0 },
            { name: "Despesas", Previsto: dados.saldo_previsto_salarios || 0, Realizado: dados.total_despesas || 0 },
          ]
        : [],
    [dados],
  );

  const dadosTurno = useMemo(
    () => Object.entries(dados?.alunos_por_turno || {}).map(([name, value]) => ({ name, value })),
    [dados],
  );

  const aniversariantes = useMemo(
    () =>
      [...(dados?.aniversariantes || [])].sort(
        (a, b) => dayjs.utc(a.data_nascimento).date() - dayjs.utc(b.data_nascimento).date(),
      ),
    [dados],
  );

  const tituloMes = dayjs(`${ano}-${mes}-01`).format("MMMM YYYY");

  const cabecalho = (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
      <div>
        <Title level={1} className="!mb-1">Dashboard</Title>
        <p className="text-slate-500">Visão financeira por competência (mês de referência).</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => alterarMes(-1)}
          aria-label="Mês anterior"
          className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="min-h-11 min-w-[170px] px-4 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white font-bold text-brown capitalize">
          {tituloMes}
        </span>
        <button
          type="button"
          onClick={() => alterarMes(1)}
          aria-label="Próximo mês"
          className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <Button
          onClick={() => setPedindoSenha(true)}
          disabled={!dados?.competencia?.encerrada || dados?.competencia?.fechada}
        >
          <Lock className="w-5 h-5" /> Fechar mês
        </Button>
      </div>
    </div>
  );

  if (loading && !dados)
    return (
      <Container>
        {cabecalho}
        <p className="text-slate-400 animate-pulse">Carregando indicadores…</p>
      </Container>
    );

  if (!dados)
    return (
      <Container>
        {cabecalho}
        <p className="text-slate-500">Não foi possível carregar os dados.</p>
      </Container>
    );

  const previsto = dados.saldo_previsto_mensalidades || 0;
  const pctPrevisto = previsto > 0 ? Math.round((dados.total_receitas / previsto) * 100) : null;
  const nPagos = (dados.pagos_ids || []).length;
  const nDevidos = nPagos + inadimplentes.length + (dados.em_tolerancia?.length || 0) + (dados.a_vencer_total || 0);
  const fechada = dados.competencia?.fechada;
  const encerrada = dados.competencia?.encerrada;
  const nomeMes = dayjs(`${ano}-${mes}-01`).format("MMMM");

  return (
    <Container className="pb-10">
      {cabecalho}

      {dados.competencia?.sem_cobranca && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-[#FDF1DC] px-5 py-4 text-[#8A5300]">
          <CalendarOff className="w-5 h-5 mt-0.5 shrink-0" />
          <p className="text-sm leading-relaxed">
            <b className="capitalize">{nomeMes}</b> está marcado como mês sem cobrança
            {dados.competencia.motivo_sem_cobranca ? ` (${dados.competencia.motivo_sem_cobranca})` : ""}.
            Nenhum aluno aparece em atraso e o valor previsto é zero. Pagamentos lançados continuam somando na receita.
          </p>
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        <KPICard
          titulo="Receita realizada"
          valor={formatarParaBRL(dados.total_receitas)}
          sub={pctPrevisto != null ? `${pctPrevisto}% do previsto` : "Sem previsão no mês"}
          icon={TrendingUp}
          tom="ok"
        />
        <KPICard
          titulo="Despesas"
          valor={formatarParaBRL(dados.total_despesas)}
          sub="Salários e outras saídas"
          icon={Wallet}
          tom="warn"
        />
        <KPICard
          titulo="Saldo do mês"
          valor={formatarParaBRL(dados.saldo_caixa)}
          sub="Receitas − despesas"
          icon={dados.saldo_caixa >= 0 ? CheckCircle2 : TrendingDown}
          tom={dados.saldo_caixa >= 0 ? "info" : "bad"}
        />
        <KPICard
          titulo="Adimplência"
          valor={dados.taxa_adimplencia != null ? `${Math.round(dados.taxa_adimplencia)}%` : "—"}
          sub={nDevidos > 0 ? `${nPagos} de ${nDevidos} em dia` : "Nenhuma cobrança no mês"}
          icon={Users}
          tom="ok"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <section className={`${CARD} p-5 sm:p-6 lg:col-span-2`}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-extrabold text-brown">Previsto × realizado</h2>
              <p className="text-sm text-slate-500">Receitas e despesas do mês</p>
            </div>
            <div className="flex gap-4 text-[13px] font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-[#D8E6EA]" />Previsto</span>
              <span className="inline-flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-blue-500" />Realizado</span>
            </div>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosFinanceiros} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFE7DB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#7A6A58", fontSize: 13, fontWeight: 600 }} dy={8} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tickFormatter={(v) => `R$ ${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}k`}
                  tick={{ fill: "#7A6A58", fontSize: 12 }}
                />
                <RechartsTooltip
                  cursor={{ fill: "#F9F5EF" }}
                  formatter={(v) => formatarParaBRL(v)}
                  contentStyle={{ borderRadius: "12px", border: "1px solid #E7DDCE", boxShadow: "0 8px 24px rgba(58,40,20,.12)" }}
                />
                <Bar dataKey="Previsto" fill="#D8E6EA" radius={[6, 6, 0, 0]} barSize={34} />
                <Bar dataKey="Realizado" fill="#1F7A8C" radius={[6, 6, 0, 0]} barSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={`${CARD} p-5 sm:p-6`}>
          <h2 className="text-xl font-extrabold text-brown">Alunos por turno</h2>
          {dadosTurno.length === 0 ? (
            <p className="text-slate-500 mt-4">Nenhum aluno ativo.</p>
          ) : (
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <div className="relative w-[150px] h-[150px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={dadosTurno} innerRadius={48} outerRadius={72} paddingAngle={2} dataKey="value" stroke="none">
                      {dadosTurno.map((_, i) => (
                        <Cell key={i} fill={CORES_TURNO[i % CORES_TURNO.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: "10px" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <b className="text-2xl text-slate-800">{dados.alunos_ativos}</b>
                  <span className="text-xs text-slate-500">alunos</span>
                </div>
              </div>
              <ul className="flex flex-col gap-2.5 text-sm font-semibold text-slate-700">
                {dadosTurno.map((t, i) => (
                  <li key={t.name} className="flex items-center gap-2">
                    <i className="w-3 h-3 rounded" style={{ background: CORES_TURNO[i % CORES_TURNO.length] }} />
                    {t.name} · {t.value}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <section className={`${CARD} lg:col-span-2 overflow-hidden`}>
          <div className="flex items-center justify-between gap-3 p-5 sm:p-6 pb-4">
            <h2 className="text-xl font-extrabold text-brown">Mensalidades em atraso</h2>
            <Chip tom={inadimplentes.length ? "bad" : "ok"}>
              {inadimplentes.length} aluno{inadimplentes.length !== 1 ? "s" : ""}
            </Chip>
          </div>

          {inadimplentes.length === 0 ? (
            <div className="px-6 pb-10 pt-4 flex flex-col items-center text-center">
              <span className="w-14 h-14 rounded-full bg-[#E3F4EA] flex items-center justify-center mb-3">
                <CheckCircle2 className="w-7 h-7 text-[#1F7A52]" />
              </span>
              <p className="text-slate-700 font-bold">Tudo certo!</p>
              <p className="text-slate-500 text-sm">Nenhuma mensalidade em atraso.</p>
            </div>
          ) : (
            <>
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 border-y border-slate-200 bg-slate-50">
                <span className="col-span-4">Aluno</span>
                <span className="col-span-2">Vencimento</span>
                <span className="col-span-2">Atraso</span>
                <span className="col-span-2 text-right">Valor</span>
                <span className="col-span-2 text-right">Ação</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {visiveis.map((a, i) => (
                  <li
                    key={a.id ?? `${a.nome}-${i}`}
                    onClick={() => navigate(`/app/alunos/${a.id}`)}
                    className="px-4 sm:px-6 py-3 md:grid md:grid-cols-12 md:gap-4 md:items-center flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-slate-50"
                  >
                    <div className="md:col-span-4 flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-extrabold">
                        {a.nome.charAt(0).toUpperCase()}
                      </span>
                      <b className="text-slate-800 truncate">{a.nome}</b>
                    </div>
                    <div className="md:col-span-2 text-sm text-slate-600">
                      {a.vencimento ? dayjs(String(a.vencimento).split("T")[0]).format("DD/MM") : "—"}
                    </div>
                    <div className="md:col-span-2">
                      <Chip tom="bad">{a.dias_atraso} dia{a.dias_atraso !== 1 ? "s" : ""}</Chip>
                    </div>
                    <div className="md:col-span-2 md:text-right font-bold tabular-nums text-slate-800 whitespace-nowrap">
                      {formatarParaBRL(a.valor_mensalidade)}
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <Button
                        variant="pastelBlue"
                        size="sm"
                        className="whitespace-nowrap"
                        onClick={(e) => {
                          e.stopPropagation();
                          cobrar(a);
                        }}
                      >
                        <MessageCircle className="w-4 h-4" /> Cobrar
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
                <span>
                  Mostrando {inicio + 1}–{Math.min(inicio + POR_PAGINA, inadimplentes.length)} de {inadimplentes.length}
                </span>
                {totalPaginas > 1 && (
                  <span className="flex gap-2">
                    <Button variant="outline" size="sm" disabled={paginaAtual === 1} onClick={() => setPagina(paginaAtual - 1)}>Anterior</Button>
                    <Button variant="outline" size="sm" disabled={paginaAtual === totalPaginas} onClick={() => setPagina(paginaAtual + 1)}>Próxima</Button>
                  </span>
                )}
              </div>
            </>
          )}
        </section>

        <div className="flex flex-col gap-5">
          <section className={`${CARD} p-5 sm:p-6 flex flex-col gap-3.5`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-brown">Fechamento do mês</h2>
              <Chip tom={fechada ? "mute" : "info"}>{fechada ? "Mês fechado" : "Mês aberto"}</Chip>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              {fechada ? (
                <>
                  Fechado
                  {dados.competencia.data_fechamento ? ` em ${dayjs(dados.competencia.data_fechamento).format("DD/MM/YYYY")}` : ""}
                  . Lançamentos deste mês estão travados até você reabrir.
                </>
              ) : encerrada ? (
                <>
                  Confira os lançamentos de <b className="text-slate-800 capitalize">{nomeMes}</b> e feche o mês.
                </>
              ) : (
                <>
                  <span className="capitalize">{nomeMes}</span> só pode ser fechado a partir de{" "}
                  <b className="text-slate-800">{dayjs(`${ano}-${mes}-01`).add(1, "month").format("DD/MM/YYYY")}</b>. Depois de
                  fechado, lançamentos do mês ficam travados até você reabrir.
                </>
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button variant="outline" className="flex-1" onClick={() => navigate(`/app/relatorio?mes=${mes}&ano=${ano}`)}>
                Relatório do mês
              </Button>
              <Button className="flex-1" onClick={() => setPedindoSenha(true)} disabled={!encerrada || fechada}>
                <Lock className="w-5 h-5" /> Fechar mês
              </Button>
            </div>
          </section>

          <section className={`${CARD} p-5 sm:p-6`}>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-9 h-9 rounded-xl bg-[#FBE7F0] text-[#B03A78] flex items-center justify-center">
                <Cake className="w-[18px] h-[18px]" />
              </span>
              <h2 className="text-lg font-extrabold text-brown">Aniversariantes</h2>
            </div>
            {aniversariantes.length > 0 ? (
              <ul className="max-h-[220px] overflow-y-auto divide-y divide-slate-100">
                {aniversariantes.map((aluno, i) => (
                  <li key={aluno.id ?? `${aluno.nome}-${i}`} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 shrink-0 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-extrabold">
                        {aluno.nome.charAt(0).toUpperCase()}
                      </span>
                      <span className="text-sm font-semibold text-slate-700 truncate">{aluno.nome}</span>
                    </div>
                    <Chip tom="mute">{dayjs.utc(aluno.data_nascimento).format("DD/MM")}</Chip>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">Nenhum aniversário neste mês.</p>
            )}
          </section>
        </div>
      </div>

      <ConfirmarSenhaModal
        aberto={pedindoSenha}
        titulo="Fechar o mês"
        descricao={`Depois de fechado, ${dayjs(`${ano}-${mes}-01`).format("MMMM [de] YYYY")} não aceita novos lançamentos. Confirme com a sua senha.`}
        textoConfirmar="Fechar mês"
        onConfirmar={fecharCaixa}
        onCancelar={() => setPedindoSenha(false)}
      />
    </Container>
  );
}
