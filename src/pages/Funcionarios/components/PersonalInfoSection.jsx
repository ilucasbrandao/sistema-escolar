import React from "react";
import { User, Mail, Phone, MapPin } from "lucide-react";

const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 ml-1";
const inputClass = "w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm";

export function PersonalInfoSection({ formData, onChange, hoje }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-3">
                <div className="p-2 bg-blue-50 rounded-xl text-blue-600">
                    <User className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-base">
                    Dados Pessoais & Credenciais
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                    <label className={labelClass}>Nome Completo *</label>
                    <input
                        name="nome"
                        value={formData.nome}
                        onChange={onChange}
                        className={inputClass}
                        required
                    />
                </div>

                <div>
                    <label className={labelClass}>E-mail de Acesso (Login)</label>
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={onChange}
                            className={`${inputClass} pl-10`}
                            placeholder="professor@espacoalpe.com.br"
                        />
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Data de Nascimento</label>
                    <input
                        type="date"
                        name="data_nascimento"
                        value={formData.data_nascimento}
                        onChange={onChange}
                        max={hoje}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className={labelClass}>Telefone / WhatsApp</label>
                    <div className="relative">
                        <input
                            name="telefone"
                            value={formData.telefone}
                            onChange={onChange}
                            className={`${inputClass} pl-10`}
                            maxLength={15}
                            placeholder="(00) 00000-0000"
                        />
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Endereço Completo</label>
                    <div className="relative">
                        <input
                            name="endereco"
                            value={formData.endereco}
                            onChange={onChange}
                            className={`${inputClass} pl-10`}
                            placeholder="Rua, Número, Bairro, Cidade"
                        />
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    </div>
                </div>
            </div>
        </div>
    );
}