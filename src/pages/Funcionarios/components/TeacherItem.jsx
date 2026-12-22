import React from "react";
import { Pencil, Trash2, ChevronRight } from "lucide-react";
import { formatarParaBRL } from "../../../utils/format";

function Chip({ ativo }) {
    return (
        <span
            className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                ativo ? "bg-[#E3F4EA] text-[#1F7A52]" : "bg-slate-100 text-slate-600"
            }`}
        >
            {ativo ? "Ativo" : "Inativo"}
        </span>
    );
}

function Avatar({ nome, size = "w-10 h-10" }) {
    return (
        <span className={`${size} rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-extrabold text-sm shrink-0`}>
            {nome.charAt(0).toUpperCase()}
        </span>
    );
}

export function TeacherItem({ teacher, onClick, onEdit, onDelete }) {
    const isAtivo = teacher.status === "ativo";
    const editar = (e) => { e.stopPropagation(); onEdit(teacher.id); };
    const excluir = (e) => { e.stopPropagation(); onDelete(teacher.id); };

    return (
        <li onClick={onClick} className="cursor-pointer hover:bg-slate-50 transition">
            {/* Telas grandes */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-sm items-center">
                <div className="col-span-4 flex items-center gap-3 min-w-0">
                    <Avatar nome={teacher.nome} />
                    <div className="flex flex-col min-w-0">
                        <b className="text-[15px] text-slate-800 truncate">{teacher.nome}</b>
                        <span className="text-[13px] text-slate-500 truncate">{teacher.nivel_ensino || "—"}</span>
                    </div>
                </div>
                <span className="col-span-2 text-slate-600 font-medium">{teacher.turno || "—"}</span>
                <span className="col-span-2 text-slate-600"><b className="text-slate-800">{teacher._count?.professores_alunos ?? 0}</b> alunos</span>
                <span className="col-span-2 text-right font-bold text-slate-800 tabular-nums">{formatarParaBRL(teacher.salario)}</span>
                <span className="col-span-1"><Chip ativo={isAtivo} /></span>
                <div className="col-span-1 flex justify-end items-center gap-1">
                    <button type="button" onClick={editar} aria-label={`Editar ${teacher.nome}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition">
                        <Pencil className="w-[18px] h-[18px]" />
                    </button>
                    <button type="button" onClick={excluir} aria-label={`Excluir ${teacher.nome}`} className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition">
                        <Trash2 className="w-[18px] h-[18px]" />
                    </button>
                </div>
            </div>

            {/* Celular */}
            <div className="md:hidden flex items-center gap-3 px-4 py-3.5">
                <Avatar nome={teacher.nome} size="w-12 h-12" />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <span className="font-bold text-slate-800 truncate">{teacher.nome}</span>
                    <span className="text-sm text-slate-500">{teacher.turno || "Turno não definido"}</span>
                    <div className="flex items-center gap-2">
                        <Chip ativo={isAtivo} />
                        <span className="text-sm font-bold text-slate-800 tabular-nums">{formatarParaBRL(teacher.salario)}</span>
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <button
                        type="button"
                        onClick={editar}
                        aria-label={`Editar ${teacher.nome}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-blue-600"
                    >
                        <Pencil className="w-5 h-5" />
                    </button>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
            </div>
        </li>
    );
}
