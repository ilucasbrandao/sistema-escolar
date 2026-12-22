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
    const selectCls =
        "min-h-11 bg-white border border-slate-300 rounded-[10px] px-3 text-[15px] font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500";
    return (
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-5">
            <div className="relative flex-1 min-w-[260px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                    type="text"
                    placeholder="Buscar professor"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-10 min-h-11 bg-white border border-slate-300 rounded-[10px] text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
                />
                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        aria-label="Limpar busca"
                        className="absolute right-0.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center text-slate-400 hover:text-slate-600"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>
            <select value={turnoFilter} onChange={(e) => setTurnoFilter(e.target.value)} aria-label="Filtrar por turno" className={selectCls}>
                <option value="todos">Todos os turnos</option>
                <option value="Manhã">Manhã</option>
                <option value="Tarde">Tarde</option>
                <option value="Noite">Noite</option>
                <option value="Integral">Integral</option>
            </select>
            <select value={showInactive ? "inativos" : "ativos"} onChange={(e) => setShowInactive(e.target.value === "inativos")} aria-label="Filtrar por situação" className={selectCls}>
                <option value="ativos">Ativos</option>
                <option value="inativos">Inativos</option>
            </select>
            {temFiltroAtivo && (
                <button
                    type="button"
                    onClick={limparFiltros}
                    aria-label="Limpar filtros"
                    className="h-11 w-11 text-rose-600 hover:bg-rose-50 rounded-[10px] border border-rose-200 bg-white transition flex items-center justify-center"
                >
                    <FilterX className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
