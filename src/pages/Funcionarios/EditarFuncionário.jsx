import React from "react";
import { ChevronLeftIcon, Save, Loader2 } from "lucide-react";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";

import { useEditTeacher } from "../../hooks/Teacher/useEditTeacher";
import { PersonalInfoSection } from "./components/PersonalInfoSection";
import { ContractSection } from "./components/ContractSection";
import { FinancialSection } from "./components/FinancialSection";
import { StudentsAllocationSection } from "./components/StudentsAllocationSection";

export function EditarFuncionario() {
    const {
        id,
        formData,
        alunosDisponiveis,
        isLoadingData,
        isSaving,
        handleChange,
        handleAlunoToggle,
        handleSubmit,
        navigate,
    } = useEditTeacher();

    const hoje = new Date().toISOString().split("T")[0];

    if (isLoadingData) {
        return (
            <Container className="flex justify-center items-center h-screen">
                <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                    <span className="text-slate-500 font-medium text-sm">
                        Carregando dados do professor...
                    </span>
                </div>
            </Container>
        );
    }

    return (
        <Container className="pb-28">
            {/* Header */}
            <header className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => navigate("/app/professores")}
                        className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition"
                    >
                        <ChevronLeftIcon className="w-5 h-5" />
                    </Button>
                    <div>
                        <Title level={2} className="!mb-0 text-2xl font-bold text-slate-800">
                            Editar Professor
                        </Title>
                        <span className="text-xs text-slate-400 font-mono">ID #{id}</span>
                    </div>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto">
                {/* 1. Dados Pessoais & Credenciais */}
                <PersonalInfoSection
                    formData={formData}
                    onChange={handleChange}
                    hoje={hoje}
                />

                {/* 2. Contrato e Função */}
                <ContractSection formData={formData} onChange={handleChange} />

                {/* 3. Financeiro & Status */}
                <FinancialSection formData={formData} onChange={handleChange} />

                {/* 4. Alocação de Alunos */}
                <StudentsAllocationSection
                    alunosDisponiveis={alunosDisponiveis}
                    selectedAlunosIds={formData.alunos_ids}
                    onToggleAluno={handleAlunoToggle}
                />

                {/* Footer Flutuante / Sticky */}
                <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 p-4 z-40 shadow-lg">
                    <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate("/app/professores")}
                            className="hidden sm:inline-flex text-slate-600 hover:bg-slate-100"
                        >
                            Descartar
                        </Button>

                        <Button
                            type="submit"
                            disabled={isSaving}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-blue-200 transition flex items-center gap-2 min-w-[200px] justify-center ml-auto"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Salvando...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    <span>Salvar Alterações</span>
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </form>
        </Container>
    );
}