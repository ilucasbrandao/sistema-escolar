import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Title, Paragraph } from "../../components/Container";
import { Button } from "../../components/Button";
import {
    User,
    GraduationCap,
    ClipboardCheck,
    BookOpen,
    Search,
    Calendar,
    Sparkles
} from "lucide-react";

export function MeusAlunosProfessor() {
    const navigate = useNavigate();
    const [alunos, setAlunos] = useState([]);
    const [busca, setBusca] = useState("");
    const [loading, setLoading] = useState(true);

    // Recupera o usuário logado no sistema
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {
        async function carregarMeusAlunos() {
            try {
                setLoading(true);

                // Chamada à API filtrando pelo ID do professor logado
                // Exemplo: /api/app/alunos?professorId=${user.id}
                const response = await fetch(`/api/app/alunos?professorId=${user.id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setAlunos(data);
                }
            } catch (error) {
                console.error("Erro ao carregar alunos do professor:", error);
            } finally {
                setLoading(false);
            }
        }

        if (user.id) {
            carregarMeusAlunos();
        }
    }, [user.id]);

    // Filtro de busca por nome do aluno na tela
    const alunosFiltrados = alunos.filter((aluno) =>
        aluno.nome.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <Container variant="clean" className="py-6 sm:py-8">
            {/* Cabeçalho de Boas-Vindas */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Painel do Tutor</span>
                    </div>
                    <Title level={1}>Meus Alunos Acompanhados</Title>
                    <Paragraph muted size="base">
                        Gerencie o progresso pedagógico e preencha as avaliações dos seus alunos.
                    </Paragraph>
                </div>

                {/* Campo de Busca por Nome */}
                <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar aluno por nome..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-xs"
                    />
                </div>
            </div>

            {/* Lista de Alunos em Cards */}
            {loading ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
                    <p className="text-sm font-semibold text-slate-500 animate-pulse">
                        Carregando seus alunos vinculados...
                    </p>
                </div>
            ) : alunosFiltrados.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6">
                    <User className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-base font-bold text-slate-700">Nenhum aluno encontrado</p>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        {busca
                            ? "Nenhum aluno corresponde ao filtro pesquisado."
                            : "Você ainda não possui alunos vinculados sob sua responsabilidade pedagógica."}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {alunosFiltrados.map((aluno) => (
                        <div
                            key={aluno.id}
                            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-4"
                        >
                            {/* Topo do Card: Foto e Dados da Criança */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shrink-0 font-bold text-base border border-blue-100">
                                    {aluno.nome ? aluno.nome.charAt(0).toUpperCase() : <User className="w-6 h-6" />}
                                </div>

                                <div className="overflow-hidden">
                                    <h4 className="font-extrabold text-base text-slate-800 truncate">
                                        {aluno.nome}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 font-medium">
                                        <GraduationCap className="w-4 h-4 text-slate-400" />
                                        <span>{aluno.serie || "Série não informada"}</span>
                                    </div>
                                    {aluno.diasAtendimento && (
                                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 font-medium">
                                            <Calendar className="w-4 h-4 text-slate-400" />
                                            <span>{aluno.diasAtendimento}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Ações Rápidas do Professor */}
                            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                                {/* Botão para acessar o Diário Diário */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigate(`/app/diario/${aluno.id}`)}
                                    className="w-full justify-center text-xs"
                                >
                                    <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                                    <span>Diário</span>
                                </Button>

                                {/* Botão para Nova Avaliação Bimestral */}
                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => navigate(`/app/avaliacao-bimestral/${aluno.id}`)}
                                    className="w-full justify-center text-xs"
                                >
                                    <ClipboardCheck className="w-3.5 h-3.5 text-blue-200" />
                                    <span>Avaliar</span>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Container>
    );
}