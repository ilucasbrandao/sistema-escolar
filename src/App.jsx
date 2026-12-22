import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./services/api";
import { useAuth } from "./context/AuthContext";
import {
  GraduationCap,
  Wallet,
  CalendarDays,
  AlertTriangle,
  Lock,
  Gift,
  Plus,
  Search,
  FileSpreadsheet,
  BookOpen,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import Footer from "./components/Footer";
import { formatarParaBRL } from "./utils/format";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import "dayjs/locale/pt-br";

dayjs.extend(utc);
dayjs.locale("pt-br");

const TONS = {
  info: "bg-blue-50 text-blue-700",
  ok: "bg-[#E3F4EA] text-[#1F7A52]",
  warn: "bg-[#FDF1DC] text-[#8A5300]",
  bad: "bg-[#FBE7E4] text-[#A8322B]",
};

const CARD =
  "bg-white border border-slate-200 rounded-2xl shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

function Kpi({ rotulo, valor, detalhe, icone: Icone, tom }) {
  return (
    <div className={`${CARD} p-5 flex flex-col gap-3 min-w-0`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-bold text-slate-500">{rotulo}</span>
        <span
          className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${TONS[tom]}`}
        >
          <Icone className="w-[18px] h-[18px]" />
        </span>
      </div>
      <div className="text-[26px] sm:text-[28px] leading-tight font-extrabold text-slate-800 tabular-nums">
        {valor}
      </div>
      <div className="text-[13px] text-slate-500">{detalhe}</div>
    </div>
  );
}

function ItemAtencao({ icone: Icone, tom, titulo, detalhe, acao, onClick }) {
  return (
    <div className="flex items-center gap-3.5 py-3.5 border-b border-slate-100 last:border-0">
      <span
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TONS[tom]}`}
      >
        <Icone className="w-5 h-5" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-[15px] text-slate-800">{titulo}</p>
        <p className="text-sm text-slate-500 truncate">{detalhe}</p>
      </div>
      <button
        onClick={onClick}
        className="min-h-10 px-3.5 rounded-[10px] bg-blue-50 text-blue-700 text-[13px] font-bold hover:bg-blue-100 transition shrink-0"
      >
        {acao}
      </button>
    </div>
  );
}

function Atalho({ icone: Icone, titulo, detalhe, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${CARD} p-4 flex items-center gap-3.5 text-left hover:shadow-md hover:-translate-y-0.5 transition min-w-0`}
    >
      <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
        <Icone className="w-[22px] h-[22px]" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block font-extrabold text-[15px] text-slate-800">
          {titulo}
        </span>
        <span className="block text-sm text-slate-500">{detalhe}</span>
      </span>
      <ChevronRight className="w-[18px] h-[18px] text-slate-400 shrink-0" />
    </button>
  );
}

export default function App() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [dados, setDados] = useState(null);
  const [mesAnterior, setMesAnterior] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState("");

  const hora = new Date().getHours();
  const saudacao =
    hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
  const hoje = dayjs();
  const dataHoje = hoje.format("dddd, D [de] MMMM");
  const primeiroNome = user?.nome ? user.nome.split(" ")[0] : "Equipe";

  const carregar = async () => {
    setLoading(true);
    setErro(false);
    try {
      const anterior = hoje.subtract(1, "month");
      const [atual, ant] = await Promise.all([
        api.get("/dashboard"),
        api.get("/dashboard", {
          params: { mes: anterior.month() + 1, ano: anterior.year() },
        }),
      ]);
      setDados(atual.data);
      setMesAnterior({ ...ant.data.competencia, nome: anterior.format("MMMM") });
    } catch (e) {
      console.error("Erro ao carregar a tela inicial", e);
      setErro(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buscar = (e) => {
    e.preventDefault();
    if (busca.trim()) {
      navigate(`/app/alunos?search=${encodeURIComponent(busca.trim())}`);
    }
  };

  // ---- números da tela
  const inad = dados?.inadimplentes ?? [];
  const tolerancia = dados?.em_tolerancia ?? [];
  const previsto = Number(dados?.saldo_previsto_mensalidades ?? 0);
  const recebido = Number(dados?.total_receitas ?? 0);
  const aReceber = Math.max(previsto - recebido, 0);
  const emAberto = (dados?.a_vencer_total ?? 0) + tolerancia.length + inad.length;
  const taxa = dados?.taxa_adimplencia;
  const feedbacks = dados?.feedbacks_atrasados ?? [];
  const mesAtual = hoje.format("MMMM");

  const nomesInad = inad
    .slice(0, 3)
    .map((a) => a.nome.split(" ")[0])
    .join(", ");
  const maisInad = inad.length > 3 ? ` e mais ${inad.length - 3}` : "";

  const aniversariantes = (dados?.aniversariantes ?? [])
    .map((a) => {
      const nasc = dayjs.utc(a.data_nascimento);
      return {
        nome: a.nome,
        dia: nasc.date(),
        mes: nasc.month() + 1,
        idade: hoje.year() - nasc.year(),
      };
    })
    .filter((a) => a.dia >= hoje.date())
    .sort((a, b) => a.dia - b.dia)
    .slice(0, 4);

  const alertas = [];
  if (inad.length > 0) {
    alertas.push(
      <ItemAtencao
        key="atraso"
        icone={AlertTriangle}
        tom="bad"
        titulo={`${inad.length} mensalidade${inad.length > 1 ? "s" : ""} em atraso`}
        detalhe={`${nomesInad}${maisInad}`}
        acao="Ver lista"
        onClick={() => navigate("/app/notificacoes")}
      />,
    );
  }
  if (tolerancia.length > 0) {
    alertas.push(
      <ItemAtencao
        key="tolerancia"
        icone={CalendarDays}
        tom="warn"
        titulo={`${tolerancia.length} mensalidade${tolerancia.length > 1 ? "s" : ""} em tolerância`}
        detalhe="Venceram há poucos dias e ainda não contam como atraso"
        acao="Conferir"
        onClick={() => navigate("/app/notificacoes")}
      />,
    );
  }
  if (mesAnterior && mesAnterior.encerrada && !mesAnterior.fechada) {
    alertas.push(
      <ItemAtencao
        key="fechar"
        icone={Lock}
        tom="info"
        titulo={`${mesAnterior.nome} pode ser fechado`}
        detalhe="O fechamento do mês anterior ainda está em aberto"
        acao="Fechar mês"
        onClick={() => navigate("/app/dashboard")}
      />,
    );
  }
  if (feedbacks.length > 0) {
    alertas.push(
      <ItemAtencao
        key="feedback"
        icone={BookOpen}
        tom="warn"
        titulo={`${feedbacks.length} aluno${feedbacks.length > 1 ? "s" : ""} sem parecer há mais de 15 dias`}
        detalhe={feedbacks
          .slice(0, 3)
          .map((f) => f.nome.split(" ")[0])
          .join(", ")}
        acao="Abrir diário"
        onClick={() => navigate("/app/diario-classe")}
      />,
    );
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 lg:py-8 flex flex-col gap-6 min-h-screen">
      {/* Saudação e ações */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-bold tracking-wider uppercase text-blue-700">
            {dataHoje}
          </p>
          <h1 className="mt-1 text-[28px] sm:text-[34px] leading-tight font-extrabold text-brown">
            {saudacao}, {primeiroNome}
          </h1>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <form onSubmit={buscar} className="relative sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar aluno ou responsável"
              aria-label="Buscar aluno ou responsável"
              className="w-full min-h-11 pl-11 pr-3 bg-white border border-slate-300 rounded-[10px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
            />
          </form>
          <button
            onClick={() => navigate("/app/alunos/cadastrar")}
            className="min-h-11 px-5 rounded-[10px] bg-blue-500 text-white font-bold text-[15px] hover:bg-blue-600 transition inline-flex items-center justify-center gap-2"
          >
            <Plus className="w-[18px] h-[18px]" />
            Nova matrícula
          </button>
        </div>
      </header>

      {erro && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-3 bg-[#FBE7E4] text-[#A8322B] rounded-xl px-4 py-3"
        >
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <p className="flex-1 text-sm font-semibold">
            Não foi possível carregar os números da tela inicial.
          </p>
          <button
            onClick={carregar}
            className="min-h-10 px-4 rounded-[10px] bg-white text-[#A8322B] text-sm font-bold"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`${CARD} p-5 h-[132px] animate-pulse`} />
          ))}
        </div>
      ) : (
        dados && (
          <>
            {/* Números do mês */}
            <section
              aria-label="Resumo do mês"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
            >
              <Kpi
                rotulo="Alunos ativos"
                valor={dados.alunos_ativos ?? 0}
                detalhe={`${dados.matriculados_mes_atual ?? 0} matrícula${(dados.matriculados_mes_atual ?? 0) === 1 ? "" : "s"} neste mês`}
                icone={GraduationCap}
                tom="info"
              />
              <Kpi
                rotulo={`Recebido em ${mesAtual}`}
                valor={formatarParaBRL(recebido)}
                detalhe={`de ${formatarParaBRL(previsto)} previstos`}
                icone={Wallet}
                tom="ok"
              />
              <Kpi
                rotulo="A receber"
                valor={formatarParaBRL(aReceber)}
                detalhe={`${emAberto} mensalidade${emAberto === 1 ? "" : "s"} em aberto`}
                icone={CalendarDays}
                tom="warn"
              />
              <Kpi
                rotulo="Em atraso"
                valor={inad.length}
                detalhe={
                  inad.length
                    ? `${formatarParaBRL(dados.inadimplencia_valor)} · vencidas há mais de 3 dias`
                    : "Nenhuma mensalidade em atraso"
                }
                icone={AlertTriangle}
                tom="bad"
              />
            </section>

            {/* Atenção + aniversariantes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
              <section className={`${CARD} p-5 sm:p-6 lg:col-span-2`}>
                <h2 className="text-xl font-extrabold text-brown">
                  Precisa da sua atenção
                </h2>
                <p className="text-sm text-slate-500 mb-1">
                  O que merece uma ação hoje.
                </p>
                {alertas.length > 0 ? (
                  alertas
                ) : (
                  <div className="flex items-center gap-3 py-6 text-[#1F7A52]">
                    <CheckCircle2 className="w-6 h-6" />
                    <p className="font-bold">Tudo em dia por aqui.</p>
                  </div>
                )}
              </section>

              <section className={`${CARD} p-5 sm:p-6`}>
                <h2 className="text-xl font-extrabold text-brown">
                  Aniversariantes
                </h2>
                <p className="text-sm text-slate-500 mb-2">
                  Ainda neste mês
                </p>
                {aniversariantes.length > 0 ? (
                  aniversariantes.map((a, i) => (
                    <div
                      key={`${a.nome}-${i}`}
                      className="flex items-center gap-3 py-2.5"
                    >
                      <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-extrabold text-sm shrink-0">
                        {a.nome.charAt(0).toUpperCase()}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-[15px] text-slate-800 truncate">
                          {a.nome}
                        </p>
                        <p className="text-sm text-slate-500">
                          {a.dia === hoje.date()
                            ? "Hoje"
                            : `${String(a.dia).padStart(2, "0")}/${String(a.mes).padStart(2, "0")}`}{" "}
                          · {a.idade} anos
                        </p>
                      </div>
                      <Gift className="w-5 h-5 text-blue-500 shrink-0" />
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 py-4">
                    Nenhum aniversário nos próximos dias.
                  </p>
                )}
              </section>
            </div>

            {/* Atalhos */}
            <section
              aria-label="Atalhos"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
            >
              <Atalho
                icone={Wallet}
                titulo="Lançar mensalidade"
                detalhe="Registrar um pagamento"
                onClick={() => navigate("/app/lancamentos/receitas")}
              />
              <Atalho
                icone={Plus}
                titulo="Registrar despesa"
                detalhe="Salário ou outra saída"
                onClick={() => navigate("/app/lancamentos/despesas")}
              />
              <Atalho
                icone={GraduationCap}
                titulo="Ver alunos"
                detalhe="Lista e cadastros"
                onClick={() => navigate("/app/alunos")}
              />
              <Atalho
                icone={FileSpreadsheet}
                titulo="Relatórios"
                detalhe="Exportar em planilha"
                onClick={() => navigate("/app/relatorios")}
              />
            </section>

            {/* Progresso do mês */}
            <section className={`${CARD} p-5 sm:p-6 flex flex-col gap-3`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-extrabold text-brown">
                  Mensalidades de {mesAtual}
                </h2>
                <span className="text-sm text-slate-500">
                  {taxa == null
                    ? "Nenhuma mensalidade vencida ainda"
                    : `${taxa}% dos alunos em dia`}
                </span>
              </div>
              <div
                className="h-3 rounded-full bg-slate-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={taxa ?? 0}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-blue-500 rounded-full transition-all"
                  style={{ width: `${Math.min(taxa ?? 0, 100)}%` }}
                />
              </div>
              <p className="text-sm text-slate-500">
                Recebido {formatarParaBRL(recebido)} de{" "}
                {formatarParaBRL(previsto)} previstos.
              </p>
            </section>
          </>
        )
      )}

      <Footer />
    </div>
  );
}
