import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { Copy, KeyRound, Lock, Search, X } from "lucide-react";
import api from "../../services/api";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const POR_PAGINA = 10;
const SELECT =
    "min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 cursor-pointer";

const PAPEIS = { professor: "Professor", responsavel: "Responsável" };

const iniciais = (nome) => nome.trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

function Dialogo({ aberto, titulo, children, acoes }) {
    if (!aberto) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label={titulo}>
            <div className="w-full max-w-md rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(42,33,24,0.25)] flex flex-col gap-4">
                <h3 className="text-xl font-extrabold text-brown">{titulo}</h3>
                <div className="text-[15px] text-slate-600 leading-relaxed">{children}</div>
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-1">{acoes}</div>
            </div>
        </div>
    );
}

function Interruptor({ ligado, onChange, desabilitado, rotulo }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={ligado}
            aria-label={rotulo}
            disabled={desabilitado}
            onClick={onChange}
            className={`relative inline-block h-7 w-12 shrink-0 rounded-full transition disabled:opacity-50 ${ligado ? "bg-blue-500" : "bg-[#C9BDAA]"}`}
        >
            <span className={`absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all ${ligado ? "right-[3px]" : "left-[3px]"}`} />
        </button>
    );
}

export default function Acessos() {
    const [usuarios, setUsuarios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [busca, setBusca] = useState("");
    const [perfil, setPerfil] = useState("");
    const [situacao, setSituacao] = useState("");
    const [pagina, setPagina] = useState(1);
    const [alvoReset, setAlvoReset] = useState(null);
    const [alvoStatus, setAlvoStatus] = useState(null);
    const [processando, setProcessando] = useState(false);
    const [senhaTemp, setSenhaTemp] = useState(null);

    const carregar = useCallback(async () => {
        try {
            const { data } = await api.get("/usuarios");
            setUsuarios(data);
            setErro("");
        } catch (e) {
            setErro(e.response?.data?.message || "Não foi possível carregar os acessos.");
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);

    const filtrados = useMemo(() => {
        const termo = busca.trim().toLowerCase();
        return usuarios.filter((u) => {
            if (perfil && u.role !== perfil) return false;
            if (situacao === "ativo" && !u.ativo) return false;
            if (situacao === "inativo" && u.ativo) return false;
            if (termo && !`${u.nome} ${u.email}`.toLowerCase().includes(termo)) return false;
            return true;
        });
    }, [usuarios, busca, perfil, situacao]);

    // Volta para a primeira página sempre que o filtro muda
    useEffect(() => {
        setPagina(1);
    }, [busca, perfil, situacao]);

    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
    const paginaAtual = Math.min(pagina, totalPaginas);
    const inicio = (paginaAtual - 1) * POR_PAGINA;
    const visiveis = filtrados.slice(inicio, inicio + POR_PAGINA);

    const redefinir = async () => {
        try {
            setProcessando(true);
            const { data } = await api.post("/usuarios/redefinir-senha", { email: alvoReset.email });
            setAlvoReset(null);
            setSenhaTemp(data.acesso);
        } catch (e) {
            toast.error(e.response?.data?.message || "Não foi possível redefinir a senha.");
        } finally {
            setProcessando(false);
        }
    };

    const alterarStatus = async () => {
        try {
            setProcessando(true);
            const novo = !alvoStatus.ativo;
            await api.patch("/usuarios/status", { email: alvoStatus.email, ativo: novo });
            toast.success(novo ? "Acesso reativado." : "Acesso desativado.");
            setAlvoStatus(null);
            await carregar();
        } catch (e) {
            toast.error(e.response?.data?.message || "Não foi possível alterar o acesso.");
        } finally {
            setProcessando(false);
        }
    };

    const ultimo = (u) => (u.ultimo_acesso ? dayjs(u.ultimo_acesso).format("DD/MM, HH:mm") : "Nunca acessou");

    return (
        <Container>
            <div className="mb-5">
                <Title level={1} className="!mb-1">Acessos</Title>
                <p className="text-slate-500">Quem pode entrar no sistema e como recuperar uma senha.</p>
            </div>

            <div className="flex gap-3 items-start rounded-xl bg-blue-50 text-blue-800 px-4 py-3.5 text-sm leading-relaxed mb-5">
                <Lock className="w-5 h-5 shrink-0 mt-0.5" />
                <p>
                    <b>Ao desativar ou redefinir a senha, as sessões abertas são encerradas na hora.</b> Administradores não
                    aparecem aqui para evitar bloqueios por engano.
                </p>
            </div>

            <div className="flex flex-wrap gap-3 mb-5">
                <div className="relative flex-1 min-w-[260px]">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    <input
                        type="text"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar por nome ou e-mail"
                        aria-label="Buscar por nome ou e-mail"
                        className="w-full pl-11 pr-10 min-h-11 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                    />
                    {busca && (
                        <button
                            type="button"
                            onClick={() => setBusca("")}
                            aria-label="Limpar busca"
                            className="absolute right-0.5 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center text-slate-400 hover:text-slate-600"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
                <select value={perfil} onChange={(e) => setPerfil(e.target.value)} aria-label="Perfil" className={SELECT}>
                    <option value="">Todos os perfis</option>
                    <option value="professor">Professores</option>
                    <option value="responsavel">Responsáveis</option>
                </select>
                <select value={situacao} onChange={(e) => setSituacao(e.target.value)} aria-label="Situação" className={SELECT}>
                    <option value="">Todas as situações</option>
                    <option value="ativo">Ativos</option>
                    <option value="inativo">Desativados</option>
                </select>
            </div>

            <section className={`${CARD} overflow-hidden`}>
                {carregando ? (
                    <p className="p-8 text-slate-400 animate-pulse">Carregando acessos…</p>
                ) : erro ? (
                    <p className="p-8 text-slate-600">{erro}</p>
                ) : filtrados.length === 0 ? (
                    <p className="p-8 text-center text-slate-500">Nenhum usuário encontrado.</p>
                ) : (
                    <>
                        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 border-b border-slate-200 bg-slate-50">
                            <span className="col-span-3">Usuário</span>
                            <span className="col-span-1">Perfil</span>
                            <span className="col-span-3">E-mail de acesso</span>
                            <span className="col-span-1">Último acesso</span>
                            <span className="col-span-2">Acesso</span>
                            <span className="col-span-2 text-right">Ação</span>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {visiveis.map((u) => (
                                <li key={u.id} className="px-4 sm:px-6 py-4 lg:grid lg:grid-cols-12 lg:gap-4 lg:items-center flex flex-col gap-3">
                                    <div className="lg:col-span-3 flex items-center gap-3 min-w-0">
                                        <span className="w-9 h-9 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-extrabold">
                                            {iniciais(u.nome)}
                                        </span>
                                        <b className="text-slate-800 truncate">{u.nome}</b>
                                    </div>
                                    <div className="lg:col-span-1">
                                        <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-bold ${u.role === "professor" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                                            {PAPEIS[u.role]}
                                        </span>
                                    </div>
                                    <div className="lg:col-span-3 text-sm text-slate-600 break-all">{u.email}</div>
                                    <div className="lg:col-span-1 text-sm text-slate-500">{ultimo(u)}</div>
                                    <div className="lg:col-span-2 flex items-center gap-2.5">
                                        <Interruptor ligado={u.ativo} rotulo={`${u.ativo ? "Desativar" : "Reativar"} acesso de ${u.nome}`} onChange={() => setAlvoStatus(u)} />
                                        <span className="text-[13px] font-semibold text-slate-500">{u.ativo ? "Ativo" : "Desativado"}</span>
                                    </div>
                                    <div className="lg:col-span-2 lg:text-right">
                                        <Button variant="outline" size="sm" className="whitespace-nowrap" onClick={() => setAlvoReset(u)}>
                                            <KeyRound className="w-4 h-4" /> Redefinir senha
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
                            <span>
                                Mostrando {inicio + 1}–{Math.min(inicio + POR_PAGINA, filtrados.length)} de {filtrados.length} usuário{filtrados.length !== 1 ? "s" : ""}
                            </span>
                            {totalPaginas > 1 && (
                                <span className="flex gap-2">
                                    <Button variant="outline" size="sm" disabled={paginaAtual === 1} onClick={() => setPagina(paginaAtual - 1)}>
                                        Anterior
                                    </Button>
                                    <Button variant="outline" size="sm" disabled={paginaAtual === totalPaginas} onClick={() => setPagina(paginaAtual + 1)}>
                                        Próxima
                                    </Button>
                                </span>
                            )}
                        </div>
                    </>
                )}
            </section>

            <Dialogo
                aberto={!!alvoReset}
                titulo={`Redefinir a senha de ${alvoReset?.nome ?? ""}?`}
                acoes={
                    <>
                        <Button variant="outline" onClick={() => setAlvoReset(null)} disabled={processando}>Cancelar</Button>
                        <Button onClick={redefinir} isLoading={processando}>Redefinir senha</Button>
                    </>
                }
            >
                A senha volta ao padrão (data de nascimento) e a pessoa será desconectada de todos os aparelhos.
            </Dialogo>

            <Dialogo
                aberto={!!alvoStatus}
                titulo={alvoStatus?.ativo ? `Desativar o acesso de ${alvoStatus?.nome}?` : `Reativar o acesso de ${alvoStatus?.nome}?`}
                acoes={
                    <>
                        <Button variant="outline" onClick={() => setAlvoStatus(null)} disabled={processando}>Cancelar</Button>
                        <Button variant={alvoStatus?.ativo ? "danger" : "primary"} onClick={alterarStatus} isLoading={processando}>
                            {alvoStatus?.ativo ? "Desativar" : "Reativar"}
                        </Button>
                    </>
                }
            >
                {alvoStatus?.ativo
                    ? "A pessoa não conseguirá entrar e será desconectada agora. Nenhum dado é apagado."
                    : "A pessoa poderá entrar novamente com a senha atual."}
            </Dialogo>

            <Dialogo aberto={!!senhaTemp} titulo="Senha redefinida" acoes={<Button onClick={() => setSenhaTemp(null)}>Concluir</Button>}>
                <p>Passe estes dados à pessoa. Esta senha só aparece agora.</p>
                <div className="mt-3 rounded-xl bg-slate-100 p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="text-sm text-slate-500 truncate">{senhaTemp?.email}</p>
                        <p className="text-lg font-extrabold text-slate-800 tabular-nums">{senhaTemp?.senhaTemporaria}</p>
                    </div>
                    <button
                        type="button"
                        aria-label="Copiar senha"
                        onClick={() => {
                            navigator.clipboard?.writeText(senhaTemp.senhaTemporaria);
                            toast.success("Senha copiada.");
                        }}
                        className="h-11 w-11 shrink-0 flex items-center justify-center rounded-lg text-slate-600 hover:bg-white"
                    >
                        <Copy className="w-5 h-5" />
                    </button>
                </div>
            </Dialogo>
        </Container>
    );
}
