import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import { Container, Title, Paragraph } from "../../components/Container";
import { Button } from "../../components/Button";
import { ArrowLeft, Save, Brain, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

export function AvaliacaoProfessor() {
  const { alunoId } = useParams();
  const navigate = useNavigate();

  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Formulário de Avaliação Pedagógica / Técnica
  const [formData, setFormData] = useState({
    bimestre: "1º Bimestre",
    humor: "Concentrado",
    conteudo: "",
    observacao: "",
    desempenhoLeitura: "Bom",
    desempenhoEscrita: "Bom",
    raciocinioLogico: "Bom",
    focoAtencao: "Médio",
  });

  useEffect(() => {
    async function carregarDadosAluno() {
      try {
        setLoading(true);
        // Busca os dados cadastrais do aluno
        const response = await api.get(`/alunos/${alunoId}`);
        setAluno(response.data);
      } catch (error) {
        console.error("Erro ao carregar dados do aluno:", error);
      } finally {
        setLoading(false);
      }
    }
    if (alunoId) carregarDadosAluno();
  }, [alunoId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      const payload = {
        aluno_id: Number(alunoId),
        bimestre: formData.bimestre,
        observacao: formData.observacao,
        avaliacao_pedagogica: {
          humor: formData.humor,
          conteudo: formData.conteudo,
          leitura: formData.desempenhoLeitura,
          escrita: formData.desempenhoEscrita,
          raciocinio_logico: formData.raciocinioLogico,
          foco_atencao: formData.focoAtencao,
        },
      };

      // Rota alinhada com o backend (/feedbacks)
      await api.post("/feedbacks", payload);
      toast.success(
        "Avaliação registrada com sucesso! Ela já está disponível para análise da psicopedagoga.",
      );
      navigate("/app/meus-alunos");
    } catch (error) {
      console.error("Erro ao salvar avaliação:", error);
      toast.error("Falha ao salvar a avaliação. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container variant="clean" className="py-12 text-center">
        <p className="text-slate-500 animate-pulse font-medium text-sm">
          Carregando informações do aluno...
        </p>
      </Container>
    );
  }

  return (
    <Container variant="clean" className="py-6 sm:py-8 max-w-4xl mx-auto">
      {/* Botão Voltar */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 mb-4 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar para Meus Alunos</span>
      </button>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs mb-6">
        <Title level={4}>
          Avaliação do Aluno:{" "}
          <span className="text-blue-700">{aluno?.nome}</span>
        </Title>
        <Paragraph muted size="sm">
          Série:{" "}
          <strong className="text-slate-800">
            {aluno?.serie || "Não informada"}
          </strong>{" "}
          | Turno:{" "}
          <strong className="text-slate-800 capitalize">
            {aluno?.turno || "Não informado"}
          </strong>
        </Paragraph>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identificação do Período */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
            <Brain className="w-4 h-4 text-blue-600" />
            <span>Período e Comportamento Geral</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Bimestre / Período
              </label>
              <select
                value={formData.bimestre}
                onChange={(e) =>
                  setFormData({ ...formData, bimestre: e.target.value })
                }
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option>1º Bimestre</option>
                <option>2º Bimestre</option>
                <option>3º Bimestre</option>
                <option>4º Bimestre</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Postura / Humor Dominante
              </label>
              <select
                value={formData.humor}
                onChange={(e) =>
                  setFormData({ ...formData, humor: e.target.value })
                }
                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option>Concentrado e Participativo</option>
                <option>Agitado / Disperso</option>
                <option>Tímido / Calmo</option>
                <option>Desmotivado</option>
              </select>
            </div>
          </div>
        </div>

        {/* Critérios Pedagógicos */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-blue-600" />
            <span>Desenvolvimento Técnico / Cognitivo</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "desempenhoLeitura",
              "desempenhoEscrita",
              "raciocinioLogico",
              "focoAtencao",
            ].map((campo) => {
              const titulos = {
                desempenhoLeitura: "Leitura & Compreensão",
                desempenhoEscrita: "Escrita & Grafia",
                raciocinioLogico: "Raciocínio Lógico-Matemático",
                focoAtencao: "Foco e Concentração nas Atividades",
              };
              return (
                <div key={campo}>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {titulos[campo]}
                  </label>
                  <select
                    value={formData[campo]}
                    onChange={(e) =>
                      setFormData({ ...formData, [campo]: e.target.value })
                    }
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <option>Excelente</option>
                    <option>Bom</option>
                    <option>Em Desenvolvimento</option>
                    <option>Necessita Suporte Intensivo</option>
                  </select>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detalhes de Conteúdo e Observações */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Observações Diárias do Tutor (Uso Interno Pedagógico)
            </label>
            <textarea
              rows={4}
              value={formData.observacao}
              onChange={(e) =>
                setFormData({ ...formData, observacao: e.target.value })
              }
              placeholder="Descreva avanços, dificuldades percebidas e comportamentos observados que ajudem a psicopedagoga..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Ações */}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            <Save className="w-4 h-4 mr-1.5" />
            <span>{saving ? "Enviando..." : "Enviar para Psicopedagoga"}</span>
          </Button>
        </div>
      </form>
    </Container>
  );
}
