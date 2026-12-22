import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardCheck, Search, User, X } from "lucide-react";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import api from "../../services/api.js";
import { useAuth } from "../../context/AuthContext";
import { Container } from "../../components/Container";
import { Button } from "../../components/Button";

dayjs.locale("pt-br");

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const POR_PAGINA = 10;

export function MeusAlunosProfessor() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [alunos, setAlunos] = useState([]);
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [loading, setLoading] = useState(true);

  const nomeCompleto = (() => {
    if (user?.nome) return user.nome;
    try {
      return JSON.parse(localStorage.getItem("user") || "{}")?.nome || "";
    } catch {
      return "";
    }
  })();
  const primeiroNome = nomeCompleto ? nomeCompleto.split(" ")[0] : "Professor(a)";

  const hora = new Date().getHours();
  const saudacao = hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
  const dataHoje = dayjs().format("dddd, D [de] MMMM");

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        const { data } = await api.get("/professores/meus-alunos");
        setAlunos(data || []);
      } catch (error) {
        console.error("Erro ao carregar alunos do professor:", error);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  const filtrados = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    return alunos
      .filter((a) => a?.nome?.toLowerCase().includes(termo))
      .sort((a, b) => (a.nome || "").localeCompare(b.nome || ""));
  }, [alunos, busca]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicio = (paginaAtual - 1) * POR_PAGINA;
  const visiveis = filtrados.slice(inicio, inicio + POR_PAGINA);

  const avaliar = (aluno) => navigate(`/app/avaliacao/${aluno.id}`);

  return (
    <Container>
      <header className="mb-6">
        <p className="text-[13px] font-bold tracking-wider uppercase text-blue-700">{dataHoje}</p>
        <h1 className="mt-1 text-[28px] sm:text-[34px] leading-tight font-extrabold text-brown">
          {saudacao}, {primeiroNome}
        </h1>
        <p className="mt-1 text-slate-500">Acompanhe seus alunos e registre as avaliações de cada um.</p>
      </header>

      <div className="relative mb-5 sm:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Buscar aluno por nome"
          aria-label="Buscar aluno por nome"
          value={busca}
          onChange={(e) => {
            setBusca(e.target.value);
            setPagina(1);
          }}
          className="w-full pl-11 pr-10 min-h-11 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
        />
        {busca && (
          <button
            type="button"
            onClick={() => {
              setBusca("");
              setPagina(1);
            }}
            aria-label="Limpar busca"
            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <section className={`${CARD} overflow-hidden`}>
        {loading ? (
          <p className="p-8 text-slate-400 animate-pulse">Carregando seus alunos…</p>
        ) : visiveis.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-12 text-center text-slate-500">
            <User className="w-10 h-10 text-slate-300" />
            <b className="text-slate-700">Nenhum aluno encontrado</b>
            <span className="text-sm max-w-sm">
              {busca
                ? "Nenhum aluno corresponde à busca."
                : "Você ainda não tem alunos vinculados. Fale com a administração."}
            </span>
          </div>
        ) : (
          <>
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 border-b border-slate-200 bg-slate-50">
              <span className="col-span-5">Aluno</span>
              <span className="col-span-3">Série</span>
              <span className="col-span-2">Turno</span>
              <span className="col-span-2 text-right">Ação</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {visiveis.map((aluno) => (
                <li
                  key={aluno.id}
                  className="px-4 sm:px-6 py-3.5 md:grid md:grid-cols-12 md:gap-4 md:items-center flex flex-col gap-3 hover:bg-slate-50 transition"
                >
                  <div className="md:col-span-5 flex items-center gap-3 min-w-0">
                    {aluno.foto_url ? (
                      <img src={aluno.foto_url} alt="" className="w-10 h-10 shrink-0 rounded-full object-cover bg-slate-100" />
                    ) : (
                      <span className="w-10 h-10 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-extrabold">
                        {(aluno.nome || "?").charAt(0).toUpperCase()}
                      </span>
                    )}
                    <b className="text-slate-800 truncate">{aluno.nome}</b>
                  </div>
                  <div className="md:col-span-3 text-sm text-slate-600">{aluno.serie || "Não informada"}</div>
                  <div className="md:col-span-2 text-sm text-slate-600 capitalize">{aluno.turno || "Não informado"}</div>
                  <div className="md:col-span-2 md:text-right">
                    <Button size="sm" className="whitespace-nowrap w-full md:w-auto" onClick={() => avaliar(aluno)}>
                      <ClipboardCheck className="w-4 h-4" /> Avaliar
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
              <span>
                Mostrando {inicio + 1}–{Math.min(inicio + POR_PAGINA, filtrados.length)} de {filtrados.length} aluno{filtrados.length !== 1 ? "s" : ""}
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
    </Container>
  );
}
