import React from "react";
import { useNavigate } from "react-router-dom";
import {
    ChevronLeftIcon,
    UserRoundPlus,
    Users,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";
import { useTeachers } from "../../hooks/Teacher/useTeachers";
import { TeacherFilters } from "./components/TeacherFilters";
import { TeacherItem } from "./components/TeacherItem";

export function Professores() {
    const navigate = useNavigate();
    const {
        teachers,
        totalCount,
        isLoading,
        searchTerm,
        setSearchTerm,
        showInactive,
        setShowInactive,
        turnoFilter,
        setTurnoFilter,
        currentPage,
        setCurrentPage,
        totalPages,
        temFiltroAtivo,
        limparFiltros,
        handleDelete,
    } = useTeachers(10);

    return (
        <Container>
            {/* Cabeçalho */}
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        onClick={() => navigate("/app")}
                        className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
                    >
                        <ChevronLeftIcon className="w-5 h-5" />
                    </Button>
                    <div>
                        <Title level={1} className="!mb-0 text-2xl font-bold text-slate-800">
                            Gestão de Professores
                        </Title>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Gerencie a equipe docente, turnos de atendimento e remunerações
                        </p>
                    </div>
                </div>

                <Button
                    onClick={() => navigate("/app/professores/cadastrar")}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition flex items-center gap-2"
                >
                    <UserRoundPlus className="w-5 h-5" />
                    <span>Novo Professor</span>
                </Button>
            </header>

            {/* Filtros */}
            <TeacherFilters
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                turnoFilter={turnoFilter}
                setTurnoFilter={setTurnoFilter}
                showInactive={showInactive}
                setShowInactive={setShowInactive}
                temFiltroAtivo={temFiltroAtivo}
                limparFiltros={limparFiltros}
            />

            {/* Contador de Resultados */}
            <div className="flex items-center justify-between px-1 mb-3 text-xs text-slate-500">
                <span className="flex items-center gap-1.5 font-medium">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    Exibindo {totalCount} professor{totalCount !== 1 ? "es" : ""}
                </span>
                {totalPages > 1 && (
                    <span>Página {currentPage} de {totalPages}</span>
                )}
            </div>

            {/* Tabela de Professores */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <ul className="divide-y divide-slate-100">
                    <li className="grid grid-cols-7 gap-4 px-5 py-3.5 bg-slate-50/80 font-bold text-[11px] text-slate-400 uppercase tracking-wider">
                        <span className="col-span-3">Nome do Professor</span>
                        <span className="col-span-2">Turno</span>
                        <span className="col-span-1">Salário</span>
                        <span className="col-span-1 text-center">Ações</span>
                    </li>

                    {isLoading ? (
                        <div className="p-12 text-center">
                            <div className="inline-block w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
                            <p className="text-sm text-slate-400">Carregando lista de professores...</p>
                        </div>
                    ) : teachers.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-slate-500 font-medium">Nenhum professor encontrado</p>
                            <p className="text-xs text-slate-400 mt-1">
                                Tente ajustar a busca ou limpar os filtros selecionados.
                            </p>
                        </div>
                    ) : (
                        teachers.map((teacher) => (
                            <TeacherItem
                                key={teacher.id}
                                teacher={teacher}
                                onClick={() => navigate(`/app/professores/${teacher.id}`)}
                                onEdit={(id) => navigate(`/app/professores/editar/${id}`)}
                                onDelete={handleDelete}
                            />
                        ))
                    )}
                </ul>
            </div>

            {/* Paginação */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-6">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                        className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    <span className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs">
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                        className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </Container>
    );
}