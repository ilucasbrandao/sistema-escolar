import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import utc from "dayjs/plugin/utc";
import { AlertTriangle, CalendarClock, CheckCircle2, Gift, Lock, MessageCircle, Wallet } from "lucide-react";
import api from "../../services/api";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { formatarParaBRL } from "../../utils/format";

dayjs.locale("pt-br");
dayjs.extend(utc);

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

const TONS = {
    bad: { borda: "border-l-[#C2403A]", bg: "bg-[#FBE7E4]", fg: "text-[#A8322B]" },
    warn: { borda: "border-l-[#8A5300]", bg: "bg-[#FDF1DC]", fg: "text-[#8A5300]" },
    info: { borda: "border-l-[#186676]", bg: "bg-blue-50", fg: "text-blue-700" },
    mute: { borda: "border-l-[#9C8F7E]", bg: "bg-slate-100", fg: "text-slate-600" },
};

const Aba = ({ ativa, onClick, children, total }) => (
    <button
        type="button"
        onClick={onClick}
        className={`h-10 px-4 rounded-full inline-flex items-center gap-2 text-sm font-bold transition ${
            ativa ? "bg-blue-500 text-white" : "bg-white text-brown border border-slate-300 hover:bg-slate-50"
        }`}
    >
        {children}
        <b className="opacity-80">{total}</b>
    </button>
);

const Item = ({ tom, icone: Icone, titulo, subtitulo, meta, children }) => {
    const t = TONS[tom];
    return (
        <div className={`${CARD} border-l-[6px] ${t.borda} px-5 py-4 flex flex-wrap items-center gap-4`}>
            <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${t.bg} ${t.fg}`}>
                <Icone className="w-[22px] h-[22px]" />
            </span>
            <div className="flex-1 min-w-[220px]">
                <p className="font-extrabold text-slate-800">{titulo}</p>
                <p className="text-sm text-slate-500 mt-0.5">{subtitulo}</p>
            </div>
            {meta && <span className={`text-sm font-bold tabular-nums ${t.fg}`}>{meta}</span>}
            {children && <div className="flex flex-wrap gap-2 w-full sm:w-auto">{children}</div>}
        </div>
    );
};

const dia = (iso) => (iso ? dayjs(String(iso).split("T")[0]) : null);

export function Notificacoes() {
    const navigate = useNavigate();
    const [inadimplentes, setInadimplentes] = useState([]);
    const [tolerancia, setTolerancia] = useState([]);
    const [aniversariantes, setAniversariantes] = useState([]);
    const [fechamentos, setFechamentos] = useState([]);
    const [diasTolerancia, setDiasTolerancia] = useState(3);
    const [mes, setMes] = useState(dayjs().month() + 1);
    const [ano, setAno] = useState(dayjs().year());
    const [aba, setAba] = useState("todas");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const carregar = async () => {
            setLoading(true);
            try {
                const anterior = dayjs(`${ano}-${mes}-01`).subtract(1, "month");
                const [atual, prev] = await Promise.all([
                    api.get("/dashboard", { params: { mes, ano } }),
                    api.get("/dashboard", { params: { mes: anterior.month() + 1, ano: anterior.year() } }).catch(() => null),
                ]);
                const d = atual.data;
                setInadimplentes(d.inadimplentes || []);
                setTolerancia(d.em_tolerancia || []);
                setAniversariantes(d.aniversariantes || []);
                setDiasTolerancia(d.competencia?.tolerancia_dias ?? 3);

                // Meses encerrados que ainda estão abertos pedem fechamento
                const lista = [];
                if (prev?.data?.competencia?.encerrada && !prev.data.competencia.fechada) {
                    lista.push({ mes: anterior.month() + 1, ano: anterior.year(), saldo: prev.data.saldo_caixa });
                }
                if (d.competencia?.encerrada && !d.competencia.fechada) {
                    lista.push({ mes, ano, saldo: d.saldo_caixa });
                }
                setFechamentos(lista);
            } catch (err) {
                console.error("Erro ao carregar pendências:", err);
                toast.error(err.response?.data?.message || "Não foi possível carregar as pendências.");
            } finally {
                setLoading(false);
            }
        };
        carregar();
    }, [mes, ano]);

    const abrirWhatsapp = (telefone, texto) => {
        const fone = telefone ? String(telefone).replace(/\D/g, "") : "";
        if (!fone) {
            toast.warn("Telefone não cadastrado para este aluno.");
            return;
        }
        window.open(`https://wa.me/55${fone}?text=${encodeURIComponent(texto)}`, "_blank");
    };

    const mesExtenso = dayjs(`${ano}-${mes}-01`).format("MMMM");

    const cobrar = (aluno) =>
        abrirWhatsapp(
            aluno.telefone,
            `Olá! Tudo bem? Passando para lembrar sobre a mensalidade de *${mesExtenso}* do(a) aluno(a) *${aluno.nome.split(" ")[0]}*. Valor: ${formatarParaBRL(aluno.valor_mensalidade)}. Qualquer dúvida, estamos à disposição! 📚`,
        );

    const lembrar = (aluno) =>
        abrirWhatsapp(
            aluno.telefone,
            `Olá! Tudo bem? Só um lembrete carinhoso: a mensalidade de *${mesExtenso}* do(a) aluno(a) *${aluno.nome.split(" ")[0]}* (${formatarParaBRL(aluno.valor_mensalidade)}) venceu${aluno.vencimento ? ` em ${dia(aluno.vencimento).format("DD/MM")}` : ""}. Se já pagou, desconsidere. Obrigada! 📚`,
        );

    const parabenizar = (aluno) => {
        const idade = dayjs().year() - dayjs.utc(aluno.data_nascimento).year();
        abrirWhatsapp(
            aluno.telefone,
            `Olá${aluno.responsavel ? `, ${aluno.responsavel.split(" ")[0]}` : ""}! Hoje é um dia especial: *${aluno.nome.split(" ")[0]}* completa ${idade} anos! 🎉 A equipe do Espaço Ao Pé da Letra deseja muitos parabéns e um ano cheio de conquistas!`,
        );
    };

    const nCobrancas = inadimplentes.length + tolerancia.length;
    const totalTodas = nCobrancas + aniversariantes.length + fechamentos.length;
    const mostrarCobrancas = aba === "todas" || aba === "cobrancas";
    const mostrarAniversarios = aba === "todas" || aba === "aniversarios";
    const mostrarFechamento = aba === "todas" || aba === "fechamento";
    const vazio = useMemo(
        () =>
            aba === "cobrancas" ? nCobrancas === 0
            : aba === "aniversarios" ? aniversariantes.length === 0
            : aba === "fechamento" ? fechamentos.length === 0
            : totalTodas === 0,
        [aba, nCobrancas, aniversariantes, fechamentos, totalTodas],
    );

    const selectCls =
        "min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 capitalize focus:outline-none focus:ring-2 focus:ring-blue-500/40";
    const hoje = dayjs();

    return (
        <Container>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                <div>
                    <Title level={1} className="!mb-1">Pendências</Title>
                    <p className="text-slate-500">Tudo o que precisa de uma ação, em um só lugar.</p>
                </div>
                <div className="flex gap-2">
                    <select value={mes} onChange={(e) => setMes(Number(e.target.value))} aria-label="Mês" className={selectCls}>
                        {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>{dayjs().month(i).format("MMMM")}</option>
                        ))}
                    </select>
                    <select value={ano} onChange={(e) => setAno(Number(e.target.value))} aria-label="Ano" className={selectCls}>
                        {Array.from({ length: 5 }, (_, i) => dayjs().year() - 2 + i).map((a) => (
                            <option key={a} value={a}>{a}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
                <Aba ativa={aba === "todas"} onClick={() => setAba("todas")} total={totalTodas}>Todas</Aba>
                <Aba ativa={aba === "cobrancas"} onClick={() => setAba("cobrancas")} total={nCobrancas}>Cobranças</Aba>
                <Aba ativa={aba === "aniversarios"} onClick={() => setAba("aniversarios")} total={aniversariantes.length}>Aniversários</Aba>
                <Aba ativa={aba === "fechamento"} onClick={() => setAba("fechamento")} total={fechamentos.length}>Fechamento</Aba>
            </div>

            {loading ? (
                <p className="text-slate-400 animate-pulse py-10 text-center">Carregando…</p>
            ) : vazio ? (
                <div className={`${CARD} p-10 text-center`}>
                    <span className="w-12 h-12 bg-[#E3F4EA] rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-6 h-6 text-[#1F7A52]" />
                    </span>
                    <h3 className="text-slate-800 font-extrabold">Tudo em dia!</h3>
                    <p className="text-slate-500 mt-1">Nada pendente neste período.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    {mostrarCobrancas &&
                        inadimplentes.map((aluno) => (
                            <Item
                                key={`c-${aluno.id}`}
                                tom="bad"
                                icone={AlertTriangle}
                                titulo={`${aluno.nome} · ${aluno.dias_atraso} dia${aluno.dias_atraso !== 1 ? "s" : ""} de atraso`}
                                subtitulo={`Mensalidade de ${mesExtenso}${aluno.vencimento ? ` · venceu em ${dia(aluno.vencimento).format("DD/MM")}` : ""}`}
                                meta={formatarParaBRL(aluno.valor_mensalidade)}
                            >
                                <Button variant="pastelBlue" size="sm" onClick={() => cobrar(aluno)}>
                                    <MessageCircle className="w-4 h-4" /> Cobrar no WhatsApp
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => navigate(`/app/lancamentos/receitas?alunoId=${aluno.id}`)}>
                                    <Wallet className="w-4 h-4" /> Dar baixa
                                </Button>
                            </Item>
                        ))}

                    {mostrarCobrancas &&
                        tolerancia.map((aluno) => (
                            <Item
                                key={`t-${aluno.id}`}
                                tom="warn"
                                icone={CalendarClock}
                                titulo={`${aluno.nome} · em tolerância`}
                                subtitulo={
                                    aluno.vencimento
                                        ? `Venceu em ${dia(aluno.vencimento).format("DD/MM")} · até ${dia(aluno.vencimento).add(diasTolerancia, "day").format("DD/MM")} sem contar como atraso`
                                        : "Dentro do prazo de tolerância"
                                }
                                meta={formatarParaBRL(aluno.valor_mensalidade)}
                            >
                                <Button variant="pastelBlue" size="sm" onClick={() => lembrar(aluno)}>
                                    <MessageCircle className="w-4 h-4" /> Lembrar no WhatsApp
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => navigate(`/app/lancamentos/receitas?alunoId=${aluno.id}`)}>
                                    <Wallet className="w-4 h-4" /> Dar baixa
                                </Button>
                            </Item>
                        ))}

                    {mostrarFechamento &&
                        fechamentos.map((f) => (
                            <Item
                                key={`f-${f.mes}-${f.ano}`}
                                tom="info"
                                icone={Lock}
                                titulo={`${dayjs(`${f.ano}-${f.mes}-01`).format("MMMM/YYYY")} pronto para fechar`}
                                subtitulo="O mês terminou e ainda está aberto"
                                meta="Fechamento"
                            >
                                <Button size="sm" onClick={() => navigate(`/app/dashboard?mes=${f.mes}&ano=${f.ano}`)}>
                                    <Lock className="w-4 h-4" /> Fechar mês
                                </Button>
                            </Item>
                        ))}

                    {mostrarAniversarios &&
                        aniversariantes.map((aluno, i) => {
                            const nasc = dayjs.utc(aluno.data_nascimento);
                            const ehHoje = nasc.date() === hoje.date() && nasc.month() === hoje.month();
                            return (
                                <Item
                                    key={`a-${aluno.id ?? `${aluno.nome}-${i}`}`}
                                    tom="mute"
                                    icone={Gift}
                                    titulo={`${aluno.nome} faz ${hoje.year() - nasc.year()} anos ${ehHoje ? "hoje" : `no dia ${nasc.format("DD/MM")}`}`}
                                    subtitulo="Mande uma mensagem de parabéns ao responsável"
                                    meta={ehHoje ? "Hoje" : nasc.format("DD/MM")}
                                >
                                    <Button variant="pastelBlue" size="sm" onClick={() => parabenizar(aluno)}>
                                        <MessageCircle className="w-4 h-4" /> Enviar parabéns
                                    </Button>
                                </Item>
                            );
                        })}
                </div>
            )}
        </Container>
    );
}
