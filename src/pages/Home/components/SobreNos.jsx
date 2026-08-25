import { Container } from "../../../components/Container";
import { Heart, ShieldCheck, Target } from "lucide-react";

export function SobreNos() {
    return (
        <section id="sobre" className="min-h-screen w-full flex items-center justify-center bg-white py-20 border-b border-slate-100">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    <div className="lg:col-span-6 space-y-6">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600">
                            Nossa História & Propósito
                        </span>
                        <h3 className="text-3xl sm:text-5xl font-extrabold text-slate-800 leading-tight">
                            Mais que reforço escolar: uma extensão do cuidado da sua família.
                        </h3>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                            O <strong className="font-bold text-slate-800">Espaço ao Pé da Letra</strong> nasceu do desejo de transformar o momento dos estudos em uma experiência leve, produtiva e acolhedora. Entendemos que cada aluno possui um ritmo único de aprendizado e necessidades específicas.
                        </p>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                            Com tutores qualificados e dedicados, auxiliamos no cumprimento dos deveres de casa, preparação para provas e desenvolvimento da disciplina diária.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
                                <Heart className="w-6 h-6 text-rose-500 mb-2" />
                                <h4 className="font-bold text-sm text-slate-800">Acolhimento</h4>
                                <p className="text-xs text-slate-500 mt-1">Ambiente seguro e afetivo.</p>
                            </div>
                            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
                                <Target className="w-6 h-6 text-blue-600 mb-2" />
                                <h4 className="font-bold text-sm text-slate-800">Foco Individual</h4>
                                <p className="text-xs text-slate-500 mt-1">Atenção ao ritmo de cada um.</p>
                            </div>
                            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
                                <ShieldCheck className="w-6 h-6 text-emerald-600 mb-2" />
                                <h4 className="font-bold text-sm text-slate-800">Confiança</h4>
                                <p className="text-xs text-slate-500 mt-1">Acompanhamento contínuo.</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-6 flex justify-center">
                        <div className="relative w-full max-w-lg h-96 sm:h-[450px] bg-slate-200 rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                            <img
                                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop"
                                alt="Ambiente pedagógico"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    );
}