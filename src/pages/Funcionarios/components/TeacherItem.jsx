import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { formatarParaBRL } from "../../../utils/format";

export function TeacherItem({ teacher, onClick, onEdit, onDelete }) {
    const isAtivo = teacher.status === "ativo";

    return (
        <li
            onClick={onClick}
            className="grid grid-cols-7 gap-4 px-5 py-3.5 text-sm items-center cursor-pointer hover:bg-slate-50/80 transition"
        >
            <span className="col-span-3 font-medium text-slate-800 flex items-center gap-2">
                {teacher.nome}
                <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize ${isAtivo
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                        : "bg-rose-50 text-rose-700 border border-rose-200/60"
                        }`}
                >
                    {teacher.status}
                </span>
            </span>

            <span className="col-span-2 text-xs text-slate-500 font-medium">
                {teacher.turno || "—"}
            </span>

            <span className="col-span-1 text-xs font-semibold text-slate-700">
                {formatarParaBRL(teacher.salario)}
            </span>

            <div className="col-span-1 flex justify-center items-center gap-1">
                <button
                    type="button"
                    title="Editar professor"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(teacher.id);
                    }}
                    className="p-1.5 rounded-lg transition text-blue-600 hover:bg-blue-50"
                >
                    <Pencil className="w-4 h-4" />
                </button>
                <button
                    type="button"
                    title="Excluir professor"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(teacher.id);
                    }}
                    className="p-1.5 rounded-lg transition text-rose-500 hover:bg-rose-50"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </li>
    );
}