import React from "react";
import { Briefcase } from "lucide-react";

const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1";
const inputClass = "w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm";

export function ContractSection({ formData, onChange }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                    <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-base">Contrato e Função</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                    <label className={labelClass}>Data de Contratação</label>
                    <input
                        type="date"
                        name="data_contratacao"
                        value={formData.data_contratacao}
                        onChange={onChange}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className={labelClass}>Nível de Ensino</label>
                    <select
                        name="nivel_ensino"
                        value={formData.nivel_ensino}
                        onChange={onChange}
                        className={`${inputClass} bg-slate-50`}
                    >
                        <option value="">Selecione...</option>
                        <option value="Educação Infantil">Educação Infantil</option>
                        <option value="Ensino Fundamental I">Ensino Fundamental I</option>
                        <option value="Ensino Fundamental II">Ensino Fundamental II</option>
                        <option value="Acompanhamento Geral">Acompanhamento Geral</option>
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Turno</label>
                    <select
                        name="turno"
                        value={formData.turno}
                        onChange={onChange}
                        className={`${inputClass} bg-slate-50`}
                    >
                        <option value="">Selecione...</option>
                        <option value="Manhã">Manhã</option>
                        <option value="Tarde">Tarde</option>
                        <option value="Noite">Noite</option>
                        <option value="Integral">Integral</option>
                    </select>
                </div>
            </div>
        </div>
    );
}