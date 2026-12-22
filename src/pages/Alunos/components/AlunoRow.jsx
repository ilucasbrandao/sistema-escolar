import { Pencil, UserX, RotateCcw, ChevronRight } from "lucide-react";
import { formatarParaBRL } from "../../../utils/format";

const TONS = {
    ok: "bg-[#E3F4EA] text-[#1F7A52]",
    bad: "bg-[#FBE7E4] text-[#A8322B]",
    warn: "bg-[#FDF1DC] text-[#8A5300]",
    info: "bg-blue-50 text-blue-700",
    mute: "bg-slate-100 text-slate-600",
};

function Chip({ tom = "mute", children }) {
    return (
        <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[13px] font-bold whitespace-nowrap ${TONS[tom]}`}>
            {children}
        </span>
    );
}

function Avatar({ student, size = "w-10 h-10" }) {
    return (
        <div className={`${size} rounded-full overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center text-blue-700 font-extrabold text-sm`}>
            {student.foto_url ? (
                <img src={student.foto_url} className="w-full h-full object-cover" alt="" />
            ) : (
                student.nome.charAt(0).toUpperCase()
            )}
        </div>
    );
}

// situacao: { texto, tom } vem da tela (dashboard do mês) — pode ser null
export function AlunoRow({ student, situacao, navigate, onToggleStatus }) {
    const abrir = () => navigate(`/app/alunos/${student.id}`);
    const editar = (e) => {
        e.stopPropagation();
        navigate(`/app/alunos/editar/${student.id}`);
    };
    const alternarStatus = (e) => {
        e.stopPropagation();
        onToggleStatus(student.id);
    };
    const inativo = student.status === "inativo";
    const premium = student.plano === "premium";
    const sub = [student.serie, student.turno].filter(Boolean).join(" · ");

    return (
        <li onClick={abrir} className="cursor-pointer hover:bg-slate-50 transition">
            {/* Computador */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-sm items-center">
                <div className="col-span-4 flex items-center gap-3 min-w-0">
                    <Avatar student={student} />
                    <div className="min-w-0">
                        <p className="font-bold text-slate-800 truncate">{student.nome}</p>
                        <p className="text-[13px] text-slate-500 truncate">{sub || "—"}</p>
                    </div>
                </div>
                <div className="col-span-3 min-w-0">
                    <p className="font-semibold text-slate-700 truncate">{student.responsavel || "—"}</p>
                    <p className="text-[13px] text-slate-500 truncate">{student.telefone || ""}</p>
                </div>
                <div className="col-span-2">
                    <Chip tom={premium ? "info" : "mute"}>{premium ? "Premium" : "Básico"}</Chip>
                </div>
                <div className="col-span-2 flex flex-col items-end gap-1">
                    <b className="tabular-nums text-slate-800">{formatarParaBRL(student.valor_mensalidade)}</b>
                    {situacao && <Chip tom={situacao.tom}>{situacao.texto}</Chip>}
                </div>
                <div className="col-span-1 flex justify-end gap-1">
                    <button
                        type="button"
                        onClick={editar}
                        aria-label={`Editar ${student.nome}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700 transition"
                    >
                        <Pencil className="w-[18px] h-[18px]" />
                    </button>
                    <button
                        type="button"
                        onClick={alternarStatus}
                        aria-label={`${inativo ? "Reativar" : "Inativar"} ${student.nome}`}
                        title={inativo ? "Reativar aluno" : "Inativar aluno"}
                        className={`flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition ${inativo ? "hover:bg-[#E3F4EA] hover:text-[#1F7A52]" : "hover:bg-[#FDF1DC] hover:text-[#8A5300]"}`}
                    >
                        {inativo ? <RotateCcw className="w-[18px] h-[18px]" /> : <UserX className="w-[18px] h-[18px]" />}
                    </button>
                </div>
            </div>

            {/* Celular */}
            <div className="md:hidden flex items-center gap-3 px-4 py-3.5">
                <Avatar student={student} size="w-12 h-12" />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <span className="font-bold text-slate-800 truncate">{student.nome}</span>
                    <span className="text-sm text-slate-500 truncate">{sub || student.responsavel}</span>
                    <div className="flex items-center gap-2 flex-wrap">
                        {situacao && <Chip tom={situacao.tom}>{situacao.texto}</Chip>}
                        <span className="text-sm font-bold text-slate-800 tabular-nums">
                            {formatarParaBRL(student.valor_mensalidade)}
                        </span>
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <button
                        type="button"
                        onClick={editar}
                        aria-label={`Editar ${student.nome}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500"
                    >
                        <Pencil className="w-5 h-5" />
                    </button>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
            </div>
        </li>
    );
}
