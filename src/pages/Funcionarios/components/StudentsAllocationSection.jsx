import React from "react";
import { Users } from "lucide-react";

export function StudentsAllocationSection({
    alunosDisponiveis,
    selectedAlunosIds,
    onToggleAluno,
}) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800 text-base">
                            Alunos Acompanhados ({selectedAlunosIds.length})
                        </h3>
                        <p className="text-xs text-slate-500">
                            Apenas alunos sem tutor ou alocados a este professor aparecem na lista.
                        </p>
                    </div>
                </div>

                <span className="text-[11px] font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
                    {alunosDisponiveis.length} disponíveis na fila
                </span>
            </div>

            {alunosDisponiveis.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <p className="text-xs font-semibold text-slate-500">
                        🎉 Todos os alunos cadastrados já possuem um professor responsável!
                    </p>
                </div>
            ) : (
                <div className="max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-1">
                    {alunosDisponiveis.map((aluno) => {
                        const checked = selectedAlunosIds.includes(aluno.id);
                        return (
                            <label
                                key={aluno.id}
                                className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition ${checked
                                    ? "bg-blue-50 border-blue-300 text-blue-800 font-bold shadow-xs"
                                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                                    }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => onToggleAluno(aluno.id)}
                                    className="rounded text-blue-600 focus:ring-blue-500"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-semibold">{aluno.nome}</p>
                                    <p className="text-[10px] text-slate-400 font-normal">
                                        {aluno.serie || "Série n/a"}
                                        {aluno.turno ? `• ${aluno.turno}` : ""}
                                    </p>
                                </div>
                            </label>
                        );
                    })}
                </div>
            )}
        </div>
    );
}