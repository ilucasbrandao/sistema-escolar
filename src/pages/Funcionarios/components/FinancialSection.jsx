import React from "react";
import { Banknote } from "lucide-react";

const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1";
const inputClass = "w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm";

export function FinancialSection({ formData, onChange }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                    <Banknote className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-base">Financeiro</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className={labelClass}>Salário Base (R$) *</label>
                    <input
                        type="number"
                        name="salario"
                        value={formData.salario}
                        onChange={onChange}
                        className={`${inputClass} font-semibold text-slate-800 text-base`}
                        step="0.01"
                        required
                    />
                </div>

                <div>
                    <label className={labelClass}>Status do Contrato</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={onChange}
                        className={`${inputClass} font-semibold ${formData.status === "ativo"
                            ? "text-emerald-700 bg-emerald-50/50"
                            : "text-rose-700 bg-rose-50/50"
                            }`}
                    >
                        <option value="ativo">Ativo</option>
                        <option value="inativo">Inativo (Desligado)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}