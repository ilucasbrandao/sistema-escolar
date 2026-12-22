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
            <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate("/app/professores")}
                        className="pl-0 text-slate-500 hover:text-slate-800 mb-1"
                    >
                        <ChevronLeftIcon className="w-5 h-5" /> Voltar para professores
                    </Button>
                    <Title level={1} className="!mb-0">
                        Editar professor
                    </Title>
                    <p className="text-sm text-slate-500 mt-1">ID #{id}</p>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="space-y-5 max-w-4xl">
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
                <div className="fixed bottom-0 left-0 right-0 lg:left-64 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 sm:px-6 lg:px-10 py-3 z-40">
                    <div className="max-w-4xl flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate("/app/professores")}
                            
                        >
                            Descartar
                        </Button>

                        <Button
                            type="submit"
                            disabled={isSaving}
                            size="lg" className="sm:min-w-[220px] sm:ml-auto"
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