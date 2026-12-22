import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Search, User, X } from "lucide-react";
import api from "../../services/api";
import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const POR_PAGINA = 10;

const Avatar = ({ aluno }) =>
    aluno.foto_url ? (
        <img src={aluno.foto_url} alt="" className="w-10 h-10 shrink-0 rounded-full object-cover bg-slate-100" />
    ) : (
        <span className="w-10 h-10 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-extrabold">
            {aluno.nome.charAt(0).toUpperCase()}
        </span>
    );

const PlanoChip = ({ premium }) => (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-[13px] font-bold ${premium ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
        {premium ? "Premium" : "Básico"}
    </span>
);

export default function ListaAlunosDiario() {
    const navigate = useNavigate();
    const [alunos, setAlunos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busca, setBusca] = useState("");
    const [pagina, setPagina] = useState(1);

    useEffect(() => {
        async function carregar() {
            try {
                const { data } = await api.get("/alunos");
                // Só alunos ativos; Premium primeiro, depois ordem alfabética
                const ativos = data
                    .filter((a) => a.status === "ativo")
                    .sort((a, b) => {
                        const pa = a.plano === "premium";
                        const pb = b.plano === "premium";
                        if (pa !== pb) return pa ? -1 : 1;
                        return a.nome.localeCompare(b.nome);
                    });
                setAlunos(ativos);
            } catch (error) {
                console.error("Erro ao listar alunos", error);
            } finally {
                setLoading(false);
            }
        }
        carregar();
    }, []);

    const filtrados = useMemo(() => {
        const termo = busca.trim().toLowerCase();
        return termo ? alunos.filter((a) => a.nome.toLowerCase().includes(termo)) : alunos;
    }, [alunos, busca]);

    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
    const paginaAtual = Math.min(pagina, totalPaginas);
    const inicio = (paginaAtual - 1) * POR_PAGINA;
    const visiveis = filtrados.slice(inicio, inicio + POR_PAGINA);

    const abrir = (aluno) => navigate(`/app/diario/${aluno.id}`);
    const serieTurma = (a) => [a.serie, a.turno].filter(Boolean).join(" · ");

    return (
        <Container>
            <div className="mb-5">
                <Title level={1} className="!mb-1">Diário escolar</Title>
                <p className="text-slate-500">Pareceres por bimestre de cada aluno.</p>
            </div>

            <div className="relative mb-5">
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
                    <p className="p-8 text-slate-400 animate-pulse">Carregando alunos…</p>
                ) : visiveis.length === 0 ? (
                    <div className="flex flex-col items-center gap-2 p-12 text-slate-500">
                        <User className="w-10 h-10 text-slate-300" />
                        Nenhum aluno encontrado.
                    </div>
                ) : (
                    <>
                        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 border-b border-slate-200 bg-slate-50">
                            <span className="col-span-5">Aluno</span>
                            <span className="col-span-2">Plano</span>
                            <span className="col-span-3">Série / turma</span>
                            <span className="col-span-2 text-right">Ação</span>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {visiveis.map((aluno) => (
                                <li
                                    key={aluno.id}
                                    onClick={() => abrir(aluno)}
                                    className="px-4 sm:px-6 py-3.5 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center flex flex-col gap-3 cursor-pointer hover:bg-slate-50"
                                >
                                    <div className="lg:col-span-5 flex items-center gap-3 min-w-0">
                                        <Avatar aluno={aluno} />
                                        <b className="text-slate-800 truncate">{aluno.nome}</b>
                                    </div>
                                    <div className="lg:col-span-2"><PlanoChip premium={aluno.plano === "premium"} /></div>
                                    <div className="lg:col-span-3 text-sm text-slate-600">
                                        {serieTurma(aluno) || <span className="text-slate-400">Sem enturmação</span>}
                                    </div>
                                    <div className="lg:col-span-2 lg:text-right">
                                        <Button
                                            variant="pastelBlue"
                                            size="sm"
                                            className="whitespace-nowrap"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                abrir(aluno);
                                            }}
                                        >
                                            <BookOpen className="w-4 h-4" /> Abrir diário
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
