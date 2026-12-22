import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import {
    Banknote,
    ChevronRight,
    MessageCircle,
    Pencil,
    Plus,
    Search,
    Users,
    X,
} from "lucide-react";
import api from "../../services/api";
import { formatarParaBRL } from "../../utils/format";
import { Button } from "../../components/Button";
import { Container } from "../../components/Container";

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

const MESES = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];
const mesExtenso = (mes, dataPagamento) => {
    const n = Number(mes);
    if (!isNaN(n) && n >= 1 && n <= 12) return MESES[n - 1];
    if (mes) return String(mes);
    return dataPagamento ? dayjs(dataPagamento).format("MMMM") : "—";
};

const Chip = ({ children, tom = "mute" }) => {
    const tons = {
        ok: "bg-[#E3F4EA] text-[#1F7A52]",
        bad: "bg-[#FBE7E4] text-[#A8322B]",
        info: "bg-blue-50 text-blue-700",
        mute: "bg-slate-100 text-slate-600",
    };
    return (
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[13px] font-bold ${tons[tom]}`}>
            {children}
        </span>
    );
};

const InfoRow = ({ label, value }) => (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
        <span className="text-sm font-semibold text-slate-500 shrink-0">{label}</span>
        <span className="text-[15px] font-semibold text-slate-800 text-right break-words min-w-0">{value || "—"}</span>
    </div>
);

const data = (iso) => (iso ? dayjs(String(iso).split("T")[0]).format("DD/MM/YYYY") : "—");
const idade = (iso) => (iso ? dayjs().diff(dayjs(String(iso).split("T")[0]), "year") : null);

export default function VisualizarDadosFuncionario() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [teacher, setTeacher] = useState(null);
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [erro, setErro] = useState("");
    const [aba, setAba] = useState("salarios");
    const [buscaAluno, setBuscaAluno] = useState("");
    const [anoFiltro, setAnoFiltro] = useState(dayjs().year().toString());

    useEffect(() => {
        async function carregar() {
            try {
                const { data } = await api.get(`/professores/${id}`);
                setTeacher(data);
                setMovimentacoes(data.movimentacoes || data.despesas || []);
            } catch (error) {
                console.error("Erro ao buscar professor:", error);
                setErro(error.response?.data?.message || "Não foi possível carregar o professor(a).");
            }
        }
        carregar();
    }, [id]);

    const anoDe = (m) => String(m.ano_referencia || dayjs(m.data_pagamento).format("YYYY"));

    const anosDisponiveis = useMemo(() => {
        const anos = new Set([dayjs().year().toString()]);
        movimentacoes.forEach((m) => anos.add(anoDe(m)));
        return Array.from(anos).sort((a, b) => b - a);
    }, [movimentacoes]);

    const movimentacoesFiltradas = useMemo(
        () => movimentacoes.filter((m) => anoFiltro === "todos" || anoDe(m) === anoFiltro),
        [movimentacoes, anoFiltro],
    );

    const totalPago = useMemo(
        () => movimentacoesFiltradas.reduce((acc, m) => acc + Number(m.valor || 0), 0),
        [movimentacoesFiltradas],
    );

    const alunosFiltrados = useMemo(() => {
        const termo = buscaAluno.trim().toLowerCase();
        return (teacher?.alunos || []).filter(
            (a) => !termo || a.nome.toLowerCase().includes(termo) || (a.serie || "").toLowerCase().includes(termo),
        );
    }, [teacher, buscaAluno]);

    const abrirWhatsapp = () => {
        if (!teacher?.telefone) {
            toast.warn("O professor não possui telefone cadastrado.");
            return;
        }
        window.open(`https://wa.me/55${teacher.telefone.replace(/\D/g, "")}`, "_blank");
    };

    const enviarComprovante = (pagamento) => {
        if (!teacher?.telefone) {
            toast.warn("O professor não possui telefone cadastrado.");
            return;
        }
        const phone = teacher.telefone.replace(/\D/g, "");
        const mensagem = `Olá, *${teacher.nome}*! \n\nSegue o comprovante de pagamento do seu salário.\n\n💰 Valor: *${formatarParaBRL(pagamento.valor)}*\n📅 Referência: *${mesExtenso(pagamento.mes_referencia, pagamento.data_pagamento)}/${anoDe(pagamento)}*\n✅ Status: Pago\n\nAtenciosamente,\n*Administração - Espaço Ao Pé da Letra*`;
        window.open(`https://wa.me/55${phone}?text=${encodeURIComponent(mensagem)}`, "_blank");
    };

    if (erro) {
        return (
            <Container>
                <p className="text-slate-600">{erro}</p>
                <Button variant="outline" className="mt-4" onClick={() => navigate("/app/professores")}>
                    Voltar para professores
                </Button>
            </Container>
        );
    }
    if (!teacher) {
        return (
            <Container>
                <p className="text-slate-400 animate-pulse">Carregando perfil…</p>
            </Container>
        );
    }

    const ativo = teacher.status === "ativo";
    const email = teacher.email || teacher.user?.email;
    const anos = idade(teacher.data_nascimento);

    return (
        <Container>
            <nav className="text-sm font-semibold text-slate-500 mb-4">
                <button type="button" onClick={() => navigate("/app/professores")} className="hover:text-blue-600">Professores</button>
                <span className="mx-1.5">/</span>
                <span className="text-slate-800">{teacher.nome}</span>
            </nav>

            {/* Cabeçalho */}
            <section className={`${CARD} p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-6 mb-5`}>
                <div className="flex items-center gap-5 flex-1 min-w-0">
                    <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-3xl sm:text-4xl font-extrabold shrink-0">
                        {teacher.nome.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-brown leading-tight break-words">{teacher.nome}</h1>
                        <div className="flex flex-wrap gap-2 mt-2.5">
                            <Chip tom={ativo ? "ok" : "bad"}>{ativo ? "Ativo" : "Inativo"}</Chip>
                            <Chip>{teacher.nivel_ensino || "Docente"}</Chip>
                            {teacher.turno && <Chip>{teacher.turno}</Chip>}
                        </div>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="pastelBlue" onClick={abrirWhatsapp}>
                        <MessageCircle className="w-5 h-5" /> Enviar WhatsApp
                    </Button>
                    <Button onClick={() => navigate(`/app/professores/editar/${id}`)}>
                        <Pencil className="w-5 h-5" /> Editar cadastro
                    </Button>
                </div>
            </section>

            {/* Dados + Histórico salarial */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5 items-start">
                <section className={`${CARD} p-5 sm:p-6`}>
                    <h2 className="text-lg font-extrabold text-brown mb-1">Dados</h2>
                    <InfoRow label="E-mail" value={email} />
                    <InfoRow label="Contato" value={teacher.telefone} />
                    <InfoRow label="Endereço" value={teacher.endereco} />
                    <InfoRow label="Nascimento" value={teacher.data_nascimento ? `${data(teacher.data_nascimento)}${anos != null ? ` · ${anos} anos` : ""}` : ""} />
                    <InfoRow label="Contratação" value={data(teacher.data_contratacao)} />
                    <InfoRow label="Turno" value={teacher.turno} />
                    <InfoRow label="Salário base" value={formatarParaBRL(teacher.salario)} />
                </section>

                <section className={`${CARD} p-5 sm:p-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <h2 className="text-lg font-extrabold text-brown">Histórico salarial</h2>
                        <div className="flex items-center gap-2">
                            <select
                                value={anoFiltro}
                                onChange={(e) => setAnoFiltro(e.target.value)}
                                aria-label="Filtrar por ano"
                                className="min-h-10 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                            >
                                <option value="todos">Todos os anos</option>
                                {anosDisponiveis.map((a) => (
                                    <option key={a} value={a}>{a}</option>
                                ))}
                            </select>
                            <Button size="sm" onClick={() => navigate(`/app/lancamentos/despesas?tipo=salario&profId=${teacher.id}`)}>
                                <Plus className="w-4 h-4" /> Lançar pagamento
                            </Button>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">
                        Total pago ({anoFiltro === "todos" ? "geral" : anoFiltro}): <b className="text-slate-800 tabular-nums">{formatarParaBRL(totalPago)}</b>
                    </p>

                    {movimentacoesFiltradas.length === 0 ? (
                        <div className="py-10 text-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 text-slate-500">
                            <Banknote className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                            Nenhum pagamento registrado no período.
                        </div>
                    ) : (
                        <ul className="divide-y divide-slate-100">
                            {movimentacoesFiltradas.map((mov) => {
                                const idMov = mov.id_despesa ?? mov.id;
                                return (
                                    <li key={idMov} className="flex items-center gap-3 py-3">
                                        <b className="w-20 text-brown">
                                            {dayjs(`${anoDe(mov)}-${String(mov.mes_referencia || dayjs(mov.data_pagamento).month() + 1).padStart(2, "0")}-01`).locale("pt-br").format("MMM/YY")}
                                        </b>
                                        <span className="flex-1 min-w-0 text-sm text-slate-500 truncate">Pago em {data(mov.data_pagamento)}</span>
                                        <b className="tabular-nums text-slate-800">{formatarParaBRL(mov.valor)}</b>
                                        <Chip tom="ok">Pago</Chip>
                                        <button
                                            type="button"
                                            onClick={() => enviarComprovante(mov)}
                                            aria-label="Enviar comprovante pelo WhatsApp"
                                            className="h-10 w-10 flex items-center justify-center rounded-lg text-slate-500 hover:bg-[#E3F4EA] hover:text-[#1F7A52]"
                                        >
                                            <MessageCircle className="w-5 h-5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => navigate(`/app/professores/${teacher.id}/despesas/${idMov}`)}
                                            aria-label="Ver detalhes do pagamento"
                                            className="h-10 w-10 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>
            </div>

            {/* Alunos acompanhados */}
            <section className={`${CARD} overflow-hidden`}>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-extrabold text-brown">Alunos acompanhados</h2>
                        <p className="text-sm text-slate-500">
                            {teacher.alunos?.length || 0} aluno{(teacher.alunos?.length || 0) !== 1 ? "s" : ""} nesta turma
                        </p>
                    </div>
                    <div className="relative sm:w-80">
                        <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Buscar aluno por nome ou série"
                            value={buscaAluno}
                            onChange={(e) => setBuscaAluno(e.target.value)}
                            className="w-full pl-11 pr-11 min-h-11 bg-white border border-slate-300 rounded-[10px] text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                        />
                        {buscaAluno && (
                            <button
                                type="button"
                                onClick={() => setBuscaAluno("")}
                                aria-label="Limpar busca"
                                className="absolute right-0.5 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {!teacher.alunos || teacher.alunos.length === 0 ? (
                    <div className="mx-5 mb-5 sm:mx-6 sm:mb-6 py-12 text-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 text-slate-500">
                        <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                        Nenhum aluno está vinculado a este professor.
                    </div>
                ) : alunosFiltrados.length === 0 ? (
                    <p className="text-slate-500 text-center py-6">Nenhum aluno encontrado para "{buscaAluno}".</p>
                ) : (
                    <ul className="divide-y divide-slate-100 border-t border-slate-200">
                        <li className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                            <span className="col-span-6">Aluno</span>
                            <span className="col-span-3">Série</span>
                            <span className="col-span-2">Turno</span>
                            <span className="col-span-1" />
                        </li>
                        {alunosFiltrados.map((aluno) => (
                            <li
                                key={aluno.id}
                                onClick={() => navigate(`/app/alunos/${aluno.id}`)}
                                className="grid grid-cols-12 gap-4 px-5 sm:px-6 py-3 items-center cursor-pointer hover:bg-slate-50 transition"
                            >
                                <div className="col-span-11 md:col-span-6 flex items-center gap-3 min-w-0">
                                    <span className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 font-extrabold flex items-center justify-center shrink-0">
                                        {aluno.nome.charAt(0).toUpperCase()}
                                    </span>
                                    <span className="min-w-0">
                                        <b className="block text-slate-800 truncate">{aluno.nome}</b>
                                        <span className="md:hidden text-sm text-slate-500">
                                            {aluno.serie || "—"} · {aluno.turno || "—"}
                                        </span>
                                    </span>
                                </div>
                                <span className="hidden md:block col-span-3 text-slate-600">{aluno.serie || "—"}</span>
                                <span className="hidden md:block col-span-2 text-slate-600">{aluno.turno || "—"}</span>
                                <ChevronRight className="col-span-1 w-5 h-5 text-slate-400 justify-self-end" />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </Container>
    );
}
