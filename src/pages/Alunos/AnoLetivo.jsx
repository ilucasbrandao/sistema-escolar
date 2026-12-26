import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import {
  ArrowLeft,
  CalendarOff,
  ChevronLeft,
  ChevronRight,
  LogOut,
  RotateCcw,
  Search,
} from "lucide-react";
import api from "../../services/api";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { ConfirmarSenhaModal } from "../../components/ConfirmarSenhaModal";
import { MOTIVOS_SAIDA } from "../../components/StatusAlunoModal";

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const CAMPO =
  "min-h-11 px-3.5 bg-white border border-slate-300 rounded-[10px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500";
const MESES = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

// Próxima volta às aulas sugerida: 18/01 do próximo ano (a partir de novembro) ou do ano corrente
const inicioSugerido = () => {
  const hoje = dayjs();
  const ano = hoje.month() >= 10 ? hoje.year() + 1 : hoje.year();
  return `${ano}-01-18`;
};

export function AnoLetivo() {
  const navigate = useNavigate();
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    try {
      const { data } = await api.get("/alunos");
      setAlunos(data);
    } catch {
      toast.error("Não foi possível carregar os alunos.");
    } finally {
      setCarregando(false);
    }
  }, []);
  useEffect(() => {
    carregar();
  }, [carregar]);

  const ativos = useMemo(
    () =>
      alunos
        .filter((a) => a.status === "ativo")
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    [alunos],
  );
  const inativos = useMemo(
    () =>
      alunos
        .filter((a) => a.status === "inativo")
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    [alunos],
  );

  return (
    <Container>
      <header className="mb-5">
        <button
          type="button"
          onClick={() => navigate("/app/alunos")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 mb-2"
        >
          Alunos
          <span className="mx-1.5">/</span>
          <span className="text-slate-800">Ano letivo</span>
        </button>
        <Title level={1} className="!mb-0">
          Ano letivo
        </Title>
        <p className="text-sm text-slate-500 mt-1">
          Marque os meses sem cobrança, encerre o ano e rematricule os alunos
          que voltam. O histórico de cada ano fica guardado.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        <MesesSemCobranca />
        <EncerrarAno
          ativos={ativos}
          carregando={carregando}
          aoConcluir={carregar}
        />
        <Rematricula
          inativos={inativos}
          carregando={carregando}
          aoConcluir={carregar}
        />
      </div>
    </Container>
  );
}

// ---------- 1. Meses sem cobrança ----------
function MesesSemCobranca() {
  const [ano, setAno] = useState(dayjs().year());
  const [marcados, setMarcados] = useState({});
  const [motivo, setMotivo] = useState("Recesso escolar");
  const [ocupado, setOcupado] = useState(null);

  const carregar = useCallback(async () => {
    try {
      const { data } = await api.get("/meses-sem-cobranca", {
        params: { ano },
      });
      setMarcados(Object.fromEntries(data.map((m) => [m.mes, m.motivo])));
    } catch {
      toast.error("Não foi possível carregar os meses sem cobrança.");
    }
  }, [ano]);
  useEffect(() => {
    carregar();
  }, [carregar]);

  const alternar = async (mes) => {
    setOcupado(mes);
    try {
      if (marcados[mes] !== undefined) {
        await api.delete("/meses-sem-cobranca", { params: { mes, ano } });
        toast.success(`${MESES[mes - 1]}/${ano} voltou a ter cobrança.`);
      } else {
        await api.put("/meses-sem-cobranca", {
          mes,
          ano,
          motivo: motivo.trim() || "Sem cobrança",
        });
        toast.success(`${MESES[mes - 1]}/${ano} marcado como sem cobrança.`);
      }
      await carregar();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Não foi possível alterar o mês.",
      );
    } finally {
      setOcupado(null);
    }
  };

  return (
    <section className={`${CARD} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-[#FDF1DC] text-[#8A5300] flex items-center justify-center">
            <CalendarOff className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-brown">
              Meses sem cobrança
            </h2>
            <p className="text-sm text-slate-500">
              Nesses meses ninguém fica em atraso e o previsto é zero.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAno(ano - 1)}
            aria-label="Ano anterior"
            className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="min-w-[80px] text-center font-bold text-brown">
            {ano}
          </span>
          <button
            type="button"
            onClick={() => setAno(ano + 1)}
            aria-label="Próximo ano"
            className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown mb-4 max-w-sm">
        Motivo (usado ao marcar um mês)
        <input
          value={motivo}
          maxLength={80}
          onChange={(e) => setMotivo(e.target.value)}
          className={CAMPO}
        />
      </label>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {MESES.map((nome, i) => {
          const mes = i + 1;
          const ativo = marcados[mes] !== undefined;
          return (
            <button
              key={mes}
              type="button"
              disabled={ocupado === mes}
              onClick={() => alternar(mes)}
              aria-pressed={ativo}
              title={
                ativo ? marcados[mes] : "Clique para marcar como sem cobrança"
              }
              className={`min-h-11 rounded-[10px] border text-sm font-bold transition ${
                ativo
                  ? "bg-[#FDF1DC] border-amber-300 text-[#8A5300]"
                  : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {nome}
            </button>
          );
        })}
      </div>
    </section>
  );
}

// ---------- 2. Encerrar ano letivo ----------
function EncerrarAno({ ativos, carregando, aoConcluir }) {
  const [escolhidos, setEscolhidos] = useState(null); // null = todos
  const [dataFim, setDataFim] = useState(`${dayjs().year()}-12-17`);
  const [motivo, setMotivo] = useState("fim_ano_letivo");
  const [pedindoSenha, setPedindoSenha] = useState(false);

  const ids = escolhidos ?? ativos.map((a) => a.id);
  const todos = ids.length === ativos.length;

  const alternar = (id) => {
    const atual = new Set(ids);
    atual.has(id) ? atual.delete(id) : atual.add(id);
    setEscolhidos([...atual]);
  };

  const confirmar = async (senha) => {
    const { data } = await api.post("/alunos/encerrar-ano", {
      data_fim: dataFim,
      motivo,
      senha,
      ...(todos ? {} : { alunos_ids: ids }),
    });
    toast.success(data.message);
    setPedindoSenha(false);
    setEscolhidos(null);
    await aoConcluir();
  };

  return (
    <section className={`${CARD} p-5 sm:p-6`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
          <LogOut className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-xl font-extrabold text-brown">
            Encerrar ano letivo
          </h2>
          <p className="text-sm text-slate-500">
            Inativa os alunos escolhidos e fecha o ciclo de cada um na data de
            saída.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
          Último dia de aula
          <input
            type="date"
            value={dataFim}
            onChange={(e) => setDataFim(e.target.value)}
            className={CAMPO}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
          Motivo
          <select
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            className={CAMPO}
          >
            {MOTIVOS_SAIDA.map((m) => (
              <option key={m.valor} value={m.valor}>
                {m.rotulo}
              </option>
            ))}
          </select>
        </label>
      </div>

      {carregando ? (
        <p className="text-slate-400 animate-pulse">Carregando alunos…</p>
      ) : ativos.length === 0 ? (
        <p className="text-slate-500">Não há alunos ativos.</p>
      ) : (
        <>
          <label className="flex items-center gap-2.5 text-sm font-bold text-brown mb-2 cursor-pointer">
            <input
              type="checkbox"
              checked={todos}
              onChange={() => setEscolhidos(todos ? [] : null)}
              className="w-5 h-5 accent-blue-600"
            />
            Todos os ativos ({ativos.length})
          </label>
          <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-slate-200">
            {ativos.map((a) => (
              <li key={a.id}>
                <label className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={ids.includes(a.id)}
                    onChange={() => alternar(a.id)}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <span className="flex-1 font-semibold text-slate-800 truncate">
                    {a.nome}
                  </span>
                  <span className="text-[13px] text-slate-500">
                    {[a.serie, a.turno].filter(Boolean).join(" · ")}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="flex justify-end mt-4">
        <Button
          disabled={!ids.length || !dataFim}
          onClick={() => setPedindoSenha(true)}
        >
          Encerrar ano ({ids.length})
        </Button>
      </div>

      <ConfirmarSenhaModal
        aberto={pedindoSenha}
        titulo="Encerrar o ano letivo?"
        descricao={`${ids.length} aluno(s) serão inativados com saída em ${dayjs(dataFim).format("DD/MM/YYYY")}.`}
        textoConfirmar="Encerrar ano"
        onConfirmar={confirmar}
        onCancelar={() => setPedindoSenha(false)}
      />
    </section>
  );
}

// ---------- 3. Rematrícula ----------
function Rematricula({ inativos, carregando, aoConcluir }) {
  const [busca, setBusca] = useState("");
  const [escolhidos, setEscolhidos] = useState({}); // id -> valor (string)
  const [dataInicio, setDataInicio] = useState(inicioSugerido());
  const [dia, setDia] = useState("");
  const [pedindoSenha, setPedindoSenha] = useState(false);

  const diaPadrao = dataInicio ? String(dayjs(dataInicio).date()) : "";
  const lista = inativos.filter((a) =>
    a.nome.toLowerCase().includes(busca.toLowerCase()),
  );
  const idsEscolhidos = Object.keys(escolhidos).map(Number);

  const alternar = (a) =>
    setEscolhidos((atual) => {
      const novo = { ...atual };
      if (a.id in novo) delete novo[a.id];
      else
        novo[a.id] =
          a.valor_mensalidade != null
            ? String(Number(a.valor_mensalidade))
            : "";
      return novo;
    });

  const confirmar = async (senha) => {
    const { data } = await api.post("/alunos/rematricular", {
      senha,
      itens: idsEscolhidos.map((id) => ({
        aluno_id: id,
        data_inicio: dataInicio,
        dia_vencimento: Number(dia || diaPadrao),
        ...(escolhidos[id] !== ""
          ? { valor_mensalidade: Number(escolhidos[id]) }
          : {}),
      })),
    });
    toast.success(data.message);
    setPedindoSenha(false);
    setEscolhidos({});
    await aoConcluir();
  };

  return (
    <section className={`${CARD} p-5 sm:p-6`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="w-11 h-11 rounded-xl bg-[#E3F4EA] text-[#1F7A52] flex items-center justify-center">
          <RotateCcw className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-xl font-extrabold text-brown">Rematrícula</h2>
          <p className="text-sm text-slate-500">
            Reative quem volta. A primeira mensalidade vence na data de início e
            as próximas no dia de vencimento.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
          Início das aulas
          <input
            type="date"
            value={dataInicio}
            onChange={(e) => setDataInicio(e.target.value)}
            className={CAMPO}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
          Dia de vencimento
          <input
            type="number"
            min="1"
            max="31"
            placeholder={diaPadrao}
            value={dia}
            onChange={(e) => setDia(e.target.value)}
            className={`${CAMPO} w-36`}
          />
        </label>
        <div className="relative flex-1 min-w-[220px] self-end">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar aluno inativo"
            aria-label="Buscar aluno inativo"
            className={`${CAMPO} w-full pl-11`}
          />
        </div>
      </div>

      {carregando ? (
        <p className="text-slate-400 animate-pulse">Carregando alunos…</p>
      ) : inativos.length === 0 ? (
        <p className="text-slate-500">
          Não há alunos inativos para rematricular.
        </p>
      ) : (
        <ul className="max-h-96 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-slate-200">
          {lista.map((a) => {
            const marcado = a.id in escolhidos;
            return (
              <li key={a.id} className="flex items-center gap-3 px-4 py-2.5">
                <input
                  type="checkbox"
                  checked={marcado}
                  onChange={() => alternar(a)}
                  aria-label={`Rematricular ${a.nome}`}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
                <span className="flex-1 font-semibold text-slate-800 truncate">
                  {a.nome}
                </span>
                <span className="hidden sm:block text-[13px] text-slate-500">
                  {[a.serie, a.turno].filter(Boolean).join(" · ")}
                </span>
                {marcado && (
                  <label className="flex items-center gap-1.5 text-sm font-bold text-brown">
                    R$
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={escolhidos[a.id]}
                      onChange={(e) =>
                        setEscolhidos({ ...escolhidos, [a.id]: e.target.value })
                      }
                      aria-label={`Mensalidade de ${a.nome}`}
                      className={`${CAMPO} w-28 !min-h-10`}
                    />
                  </label>
                )}
              </li>
            );
          })}
          {lista.length === 0 && (
            <li className="px-4 py-6 text-center text-slate-500">
              Nenhum aluno encontrado.
            </li>
          )}
        </ul>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
        <p className="text-sm text-slate-500">
          Altere o valor de cada aluno marcado para aplicar desconto de
          matrícula. Ele vale só a partir do novo ciclo.
        </p>
        <Button
          variant="success"
          disabled={!idsEscolhidos.length || !dataInicio}
          onClick={() => setPedindoSenha(true)}
        >
          Rematricular ({idsEscolhidos.length})
        </Button>
      </div>

      <ConfirmarSenhaModal
        aberto={pedindoSenha}
        titulo="Confirmar rematrícula?"
        descricao={`${idsEscolhidos.length} aluno(s) voltam a ficar ativos com início em ${dayjs(dataInicio).format("DD/MM/YYYY")}.`}
        textoConfirmar="Rematricular"
        onConfirmar={confirmar}
        onCancelar={() => setPedindoSenha(false)}
      />
    </section>
  );
}
