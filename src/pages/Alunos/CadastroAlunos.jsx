import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCadastroAluno } from "../../hooks/useCadastroAluno";

// Componentes Reutilizáveis
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { FormCard } from "../../components/FormCard";
import { inputBaseClass } from "../../components/InputBaseClass";

// Ícones
import { ArrowRight, Check, FileText, Loader2 } from "lucide-react";
import { Breadcrumb, CARD } from "../../components/PaginaForm";

// Sub-seções
import { SectionAluno } from "./components/FormSections/SectionAluno";
import { SectionResponsavel } from "./components/FormSections/SectionResponsavel";
import { SectionFinanceiro } from "./components/FormSections/SectionFinanceiro";

const PASSOS = ["Aluno", "Responsável", "Financeiro"];

export default function CadastroAlunos() {
    const navigate = useNavigate();
    const { formData, handleChange, handleSubmit, isLoading, hoje } = useCadastroAluno();
    const [passo, setPasso] = useState(0);

    const validarPasso = () => {
        if (passo === 0) {
            if (!formData.nome?.trim()) { toast.warn("Informe o nome do aluno."); return false; }
            if (!formData.serie) { toast.warn("Selecione a série."); return false; }
            if (!formData.turno) { toast.warn("Selecione o turno."); return false; }
        }
        if (passo === 1 && !formData.responsavel?.trim()) {
            toast.warn("Informe o nome do responsável.");
            return false;
        }
        return true;
    };

    const aoEnviar = (e) => {
        if (passo < 2) {
            e.preventDefault();
            if (validarPasso()) setPasso((p) => p + 1);
            return;
        }
        handleSubmit(e);
    };

    const regra = (titulo, texto) => (
        <div className="flex gap-3 py-3 border-b border-slate-100 last:border-0">
            <Check className="w-[18px] h-[18px] text-blue-500 mt-0.5 shrink-0" strokeWidth={3} />
            <div>
                <b className="text-sm text-slate-800">{titulo}</b>
                <p className="text-sm text-slate-500 leading-5">{texto}</p>
            </div>
        </div>
    );

    return (
        <Container>
            <header className="mb-6">
                <Breadcrumb itens={[{ rotulo: "Alunos", to: "/app/alunos" }, { rotulo: "Novo" }]} />
                <Title level={1} className="!mb-1">Nova matrícula</Title>
                <p className="text-slate-500">Três passos rápidos. Você pode voltar a qualquer momento.</p>
            </header>

            <ol className="flex flex-wrap items-center gap-y-3 gap-x-4 mb-6">
                {PASSOS.map((nome, i) => {
                    const atual = i === passo;
                    const feito = i < passo;
                    return (
                        <li key={nome} className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => i < passo && setPasso(i)}
                                className="flex items-center gap-2.5"
                                disabled={i > passo}
                            >
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold ${atual ? "bg-blue-500 text-white" : feito ? "bg-[#E3F4EA] text-[#1F7A52]" : "bg-slate-200 text-slate-500"}`}>
                                    {feito ? <Check className="w-4 h-4" strokeWidth={3} /> : i + 1}
                                </span>
                                <span className={`text-[15px] ${atual ? "font-extrabold text-slate-800" : "font-semibold text-slate-500"}`}>{nome}</span>
                            </button>
                            {i < PASSOS.length - 1 && <span className="hidden sm:block w-10 h-0.5 bg-slate-200" />}
                        </li>
                    );
                })}
            </ol>

            <form onSubmit={aoEnviar} className="flex flex-col lg:flex-row gap-5 items-start">
                <div className="w-full lg:flex-[2] min-w-0 flex flex-col gap-5">
                    {passo === 0 && <SectionAluno formData={formData} handleChange={handleChange} hoje={hoje} />}
                    {passo === 1 && <SectionResponsavel formData={formData} handleChange={handleChange} />}
                    {passo === 2 && (
                        <>
                            <SectionFinanceiro formData={formData} handleChange={handleChange} />
                            <FormCard title="Observações pedagógicas e restrições" icon={FileText} iconColor="bg-slate-100 text-slate-600">
                                <textarea
                                    name="observacao"
                                    value={formData.observacao}
                                    onChange={handleChange}
                                    rows={3}
                                    className={`${inputBaseClass} resize-y min-h-[90px]`}
                                    placeholder="Alergias, restrições alimentares, dificuldades de aprendizagem ou observações gerais..."
                                />
                            </FormCard>
                        </>
                    )}

                    <div className="flex flex-wrap justify-between gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => (passo === 0 ? navigate("/app/alunos") : setPasso((p) => p - 1))}
                        >
                            {passo === 0 ? "Cancelar" : "Voltar"}
                        </Button>
                        <Button type="submit" size="lg" disabled={isLoading} className="sm:min-w-[260px]">
                            {passo < 2 ? (
                                <>
                                    <span>Continuar para {PASSOS[passo + 1].toLowerCase()}</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            ) : isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Salvando...</span>
                                </>
                            ) : (
                                <>
                                    <Check className="w-5 h-5" />
                                    <span>Finalizar matrícula</span>
                                </>
                            )}
                        </Button>
                    </div>
                </div>

                <aside className={`${CARD} w-full lg:flex-1 lg:max-w-sm p-5 sm:p-6`}>
                    <h2 className="text-lg font-extrabold text-brown mb-1">Como funciona</h2>
                    {regra("Primeira cobrança", "A data da matrícula é o primeiro vencimento.")}
                    {regra("Tolerância", "3 dias depois do vencimento antes de contar como atraso.")}
                    {regra("Acesso do responsável", "No plano Premium, o e-mail e a senha inicial (data de nascimento do aluno, AAAAMMDD) são criados junto.")}
                </aside>
            </form>
        </Container>
    );
}
