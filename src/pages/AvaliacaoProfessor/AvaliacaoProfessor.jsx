import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import { Container } from "../../components/Container";
import { Button } from "../../components/Button";
import { Save, Brain, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] p-5 sm:p-6";
const LABEL = "block text-[13px] font-bold text-brown mb-1.5";
const CAMPO =
  "w-full min-h-11 px-3 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500";

export function AvaliacaoProfessor() {
  const { alunoId } = useParams();
  const navigate = useNavigate();

  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Formulário de Avaliação Pedagógica / Técnica
  const [formData, setFormData] = useState({
    bimestre: "1º Bimestre",
    humor: "Concentrado e Participativo",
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
      <Container>
        <p className="text-slate-400 animate-pulse">Carregando informações do aluno…</p>
      </Container>
    );
  }

  return (
    <Container>
      <div className="max-w-4xl">
      <nav className="text-sm font-semibold text-slate-500 mb-4">
        <button type="button" onClick={() => navigate("/app/meus-alunos")} className="hover:text-blue-600">
          Meus alunos
        </button>
        <span className="mx-1.5">/</span>
        <span className="text-slate-800">{aluno?.nome}</span>
      </nav>

      {/* Header */}
      <div className={`${CARD} mb-6`}>
        <h1 className="text-2xl font-extrabold text-brown">Avaliação de {aluno?.nome}</h1>
        <p className="text-sm text-slate-500 mt-1">
          {aluno?.serie || "Série não informada"} · <span className="capitalize">{aluno?.turno || "Turno não informado"}</span>
        </p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identificação do Período */}
        <div className={`${CARD} space-y-4`}>
          <h3 className="text-lg font-extrabold text-brown flex items-center gap-2">
            <Brain className="w-4 h-4 text-blue-600" />
            <span>Período e Comportamento Geral</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL}>
                Bimestre / Período
              </label>
              <select
                value={formData.bimestre}
                onChange={(e) =>
                  setFormData({ ...formData, bimestre: e.target.value })
                }
                className={CAMPO}
              >
                <option>1º Bimestre</option>
                <option>2º Bimestre</option>
                <option>3º Bimestre</option>
                <option>4º Bimestre</option>
              </select>
            </div>

            <div>
              <label className={LABEL}>
                Postura / Humor Dominante
              </label>
              <select
                value={formData.humor}
                onChange={(e) =>
                  setFormData({ ...formData, humor: e.target.value })
                }
                className={CAMPO}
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
        <div className={`${CARD} space-y-4`}>
          <h3 className="text-lg font-extrabold text-brown flex items-center gap-2">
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
                  <label className={LABEL}>
                    {titulos[campo]}
                  </label>
                  <select
                    value={formData[campo]}
                    onChange={(e) =>
                      setFormData({ ...formData, [campo]: e.target.value })
                    }
                    className={CAMPO}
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
        <div className={`${CARD} space-y-4`}>
          <div>
            <label className={LABEL}>
              Observações Diárias do Tutor (Uso Interno Pedagógico)
            </label>
            <textarea
              rows={4}
              value={formData.observacao}
              onChange={(e) =>
                setFormData({ ...formData, observacao: e.target.value })
              }
              placeholder="Descreva avanços, dificuldades percebidas e comportamentos observados que ajudem a psicopedagoga..."
              className="w-full p-3 bg-white border border-slate-300 rounded-[10px] text-[15px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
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
      </div>
    </Container>
  );
}
