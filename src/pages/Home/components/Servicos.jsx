import { Container } from "../../../components/Container";
import { FormCard } from "../../../components/FormCard";
import { Users, BookOpen, Smartphone, Award } from "lucide-react";

export function Servicos() {
    return (
        <section id="servicos" className="min-h-screen w-full flex items-center justify-center bg-slate-50 py-20 border-b border-slate-200/60">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 mb-2 block">
                        O Que Oferecemos
                    </span>
                    <h3 className="text-3xl sm:text-5xl font-extrabold text-slate-800">
                        Nossa Metodologia de Ensino
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 mt-3">
                        Estrutura planejada para cobrir todas as etapas do aprendizado do estudante.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FormCard title="Acompanhamento Diário" icon={BookOpen} iconColor="bg-blue-100 text-blue-600">
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Auxílio na realização dos deveres de casa, trabalhos escolares e organização do tempo de estudo.
                        </p>
                    </FormCard>

                    <FormCard title="Turmas Reduzidas" icon={Users} iconColor="bg-emerald-100 text-emerald-600">
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Garantimos que o professor oriente cada aluno de forma próxima e focada em suas maiores dificuldades.
                        </p>
                    </FormCard>

                    <FormCard title="Preparação para Provas" icon={Award} iconColor="bg-purple-100 text-purple-600">
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Revisão intensiva dos conteúdos antes das avaliações escolares para garantir confiança e boas notas.
                        </p>
                    </FormCard>

                    <FormCard title="Diário Digital dos Pais" icon={Smartphone} iconColor="bg-amber-100 text-amber-600">
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Plataforma online exclusiva para os pais acompanharem a frequência, tarefas e evolução do filho.
                        </p>
                    </FormCard>
                </div>
            </Container>
        </section>
    );
}