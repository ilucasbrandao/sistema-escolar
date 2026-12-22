import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Download, FilterX, Plus, Search, X } from "lucide-react";
import api from "../../services/api";
import { useAlunos } from "../../hooks/useAlunos";
import { useRelatorios } from "../../hooks/useRelatorio.js";
import { AlunoRow } from "./components/AlunoRow";
import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";
import { ConfirmDialog } from "../../components/ConfirmDialog";

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const SELECT =
    "min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 cursor-pointer";

export function Alunos() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { exportarAlunosAtivos } = useRelatorios();
    const {
        students,
        searchTerm,
        setSearchTerm,
        showInactive,
        setShowInactive,
        turnoFilter,
        setTurnoFilter,
        serieFilter,
        setSerieFilter,
        professorFilter,
        setProfessorFilter,
        professoresList,
        seriesList,
        currentPage,
        setCurrentPage,
        isLoading,
        itemsPerPage,
        alterarStatus,
        totalAtivos,
        totalInativos,
    } = useAlunos();
    const [alvoStatus, setAlvoStatus] = useState(null);
    const [alterando, setAlterando] = useState(false);

    // Situação da mensalidade do mês de cada aluno (só a administradora tem acesso ao dashboard)
    const [situacoes, setSituacoes] = useState(null);
    useEffect(() => {
        api.get("/dashboard")
            .then(({ data }) => {
                const mapa = new Map();
                (data.pagos_ids || []).forEach((id) => mapa.set(id, { texto: "Pago", tom: "ok" }));
                (data.em_tolerancia || []).forEach((a) => mapa.set(a.id, { texto: "Em tolerância", tom: "warn" }));
                (data.inadimplentes || []).forEach((a) => mapa.set(a.id, { texto: "Em atraso", tom: "bad" }));
                setSituacoes(mapa);
            })
            .catch(() => setSituacoes(null));
    }, []);

    // A busca da tela inicial chega como /app/alunos?search=nome
    const buscaInicial = searchParams.get("search");
    useEffect(() => {
        if (buscaInicial) setSearchTerm(buscaInicial);
    }, [buscaInicial]);

    const totalPages = Math.max(1, Math.ceil(students.length / itemsPerPage));
    const inicio = (currentPage - 1) * itemsPerPage;
    const paginated = useMemo(() => students.slice(inicio, inicio + itemsPerPage), [students, inicio, itemsPerPage]);

    const temFiltroAtivo =
        searchTerm || turnoFilter !== "todos" || serieFilter !== "todas" || professorFilter !== "todos" || showInactive;

    const limparFiltros = () => {
        setSearchTerm("");
        setTurnoFilter("todos");
        setSerieFilter("todas");
        setProfessorFilter("todos");
        setShowInactive(false);
        setCurrentPage(1);
    };

    const situacaoDe = (s) => (s.status === "ativo" && situacoes ? situacoes.get(s.id) || { texto: "A vencer", tom: "mute" } : null);

    return (
        <Container>
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                <div>
                    <Title level={1} className="!mb-0">Alunos</Title>
                    <p className="text-sm text-slate-500 mt-1">Filtre por turno, série ou professor responsável</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="outline" onClick={exportarAlunosAtivos}>
                        <Download className="w-5 h-5" /> Exportar
                    </Button>
                    <Button onClick={() => navigate("/app/alunos/cadastrar")}>
                        <Plus className="w-5 h-5" /> Novo aluno
                    </Button>
                </div>
            </header>

            {/* Filtros direto sobre o fundo, como no mockup */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="relative flex-1 min-w-[260px]">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Buscar aluno ou responsável"
                        aria-label="Buscar aluno ou responsável"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-10 min-h-11 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Limpar busca"
                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center text-slate-400 hover:text-slate-600"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                <select value={serieFilter} onChange={(e) => setSerieFilter(e.target.value)} aria-label="Série" className={SELECT}>
                    <option value="todas">Todas as séries</option>
                    {seriesList.map((serie) => (
                        <option key={serie} value={serie}>{serie}</option>
                    ))}
                </select>

                <select value={turnoFilter} onChange={(e) => setTurnoFilter(e.target.value)} aria-label="Turno" className={SELECT}>
                    <option value="todos">Todos os turnos</option>
                    <option value="Manhã">Manhã</option>
                    <option value="Tarde">Tarde</option>
                    <option value="Noite">Noite</option>
                </select>

                <select value={professorFilter} onChange={(e) => setProfessorFilter(e.target.value)} aria-label="Professor" className={`${SELECT} max-w-[240px]`}>
                    <option value="todos">Todos os professores</option>
                    {professoresList?.map((prof) => (
                        <option key={prof.id} value={prof.id}>{prof.nome}</option>
                    ))}
                </select>

                <div className="flex bg-slate-200/70 p-1 rounded-[10px]" role="group" aria-label="Situação do aluno">
                    {[
                        { inativo: false, rotulo: "Ativos", total: totalAtivos },
                        { inativo: true, rotulo: "Inativos", total: totalInativos },
                    ].map((o) => (
                        <button
                            key={o.rotulo}
                            type="button"
                            onClick={() => setShowInactive(o.inativo)}
                            aria-pressed={showInactive === o.inativo}
                            className={`h-9 px-4 rounded-lg text-sm transition ${
                                showInactive === o.inativo
                                    ? "bg-white text-brown font-bold shadow-sm"
                                    : "text-slate-500 font-semibold hover:text-slate-800"
                            }`}
                        >
                            {o.rotulo} {o.total}
                        </button>
                    ))}
                </div>

                {temFiltroAtivo && (
                    <button
                        type="button"
                        onClick={limparFiltros}
                        aria-label="Limpar filtros"
                        className="h-11 w-11 flex items-center justify-center text-rose-600 hover:bg-rose-50 rounded-[10px] border border-rose-200 transition"
                    >
                        <FilterX className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Lista */}
            <section className={`${CARD} overflow-hidden`}>
                <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3.5 bg-slate-100 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase tracking-wider">
                    <span className="col-span-4">Aluno</span>
                    <span className="col-span-3">Responsável</span>
                    <span className="col-span-2">Plano</span>
                    <span className="col-span-2 text-right">Mensalidade</span>
                    <span className="col-span-1" />
                </div>

                <ul className="divide-y divide-slate-100">
                    {isLoading ? (
                        <li className="p-12 text-center text-slate-400 animate-pulse">Carregando lista de alunos…</li>
                    ) : paginated.length === 0 ? (
                        <li className="p-12 text-center">
                            <p className="text-slate-600 font-semibold">Nenhum aluno encontrado</p>
                            <p className="text-sm text-slate-400 mt-1">Tente ajustar a busca ou limpar os filtros.</p>
                        </li>
                    ) : (
                        paginated.map((student) => (
                            <AlunoRow
                                key={student.id}
                                student={student}
                                situacao={situacaoDe(student)}
                                navigate={navigate}
                                onToggleStatus={(id) => setAlvoStatus(students.find((s) => s.id === id) || null)}
                            />
                        ))
                    )}
                </ul>

                {!isLoading && students.length > 0 && (
                    <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
                        <span>
                            Mostrando {inicio + 1}–{Math.min(inicio + itemsPerPage, students.length)} de {students.length} aluno{students.length !== 1 ? "s" : ""}
                        </span>
                        {totalPages > 1 && (
                            <span className="flex gap-2">
                                <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
                                    Anterior
                                </Button>
                                <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>
                                    Próxima
                                </Button>
                            </span>
                        )}
                    </div>
                )}
            </section>

            <ConfirmDialog
                aberto={!!alvoStatus}
                titulo={alvoStatus?.status === "inativo" ? `Reativar ${alvoStatus?.nome}?` : `Inativar ${alvoStatus?.nome}?`}
                descricao={
                    alvoStatus?.status === "inativo"
                        ? "O aluno volta para a lista de ativos e para a cobrança das mensalidades."
                        : "O aluno sai da lista de ativos e deixa de ser cobrado. Mensalidades, pareceres e demais dados continuam guardados, e você pode reativá-lo quando quiser."
                }
                textoConfirmar={alvoStatus?.status === "inativo" ? "Reativar" : "Inativar"}
                carregando={alterando}
                onConfirmar={async () => {
                    setAlterando(true);
                    await alterarStatus(alvoStatus.id, alvoStatus.status === "inativo" ? "ativo" : "inativo");
                    setAlterando(false);
                    setAlvoStatus(null);
                }}
                onCancelar={() => setAlvoStatus(null)}
            />
        </Container>
    );
}
