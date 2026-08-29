import React from "react";
import { Search, X, FilterX } from "lucide-react";

export function TeacherFilters({
    searchTerm,
    setSearchTerm,
    turnoFilter,
    setTurnoFilter,
    showInactive,
    setShowInactive,
    temFiltroAtivo,
    limparFiltros,
}) {
    return (
        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-wrap lg:flex-nowrap gap-3 items-center justify-between">
            {/* Busca por Nome */}
            <div className="relative w-full sm:w-64 lg:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder="Buscar por nome do professor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
                />
                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>

            {/* Grupo de Filtros */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-start lg:justify-end">
                {/* Filtro por Turno */}
                <select
                    value={turnoFilter}
                    onChange={(e) => setTurnoFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                >
                    <option value="todos">Todos os Turnos</option>
                    <option value="Manhã">Manhã</option>
                    <option value="Tarde">Tarde</option>
                    <option value="Noite">Noite</option>
                    <option value="Integral">Integral</option>
                </select>

                {/* Toggle Status */}
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/80">
                    <button
                        type="button"
                        onClick={() => setShowInactive(false)}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${!showInactive
                            ? "bg-white text-blue-600 shadow-xs"
                            : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        Ativos
                    </button>
                    <button
                        type="button"
                        onClick={() => setShowInactive(true)}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${showInactive
                            ? "bg-rose-500 text-white shadow-xs"
                            : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        Inativos
                    </button>
                </div>

                {/* Limpar Filtros */}
                {temFiltroAtivo && (
                    <button
                        type="button"
                        onClick={limparFiltros}
                        title="Limpar todos os filtros"
                        className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl border border-rose-200 transition flex items-center justify-center"
                    >
                        <FilterX className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>
    );
}