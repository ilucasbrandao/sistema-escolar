import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

// Função utilitária para máscara de telefone
export const maskPhone = (value) => {
  if (!value) return "";
  return value
    .replace(/\D/g, "")
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .replace(/(-\d{4})\d+?$/, "$1");
};

// Formata strings ISO do banco para 'YYYY-MM-DD'
export const formatToInputDate = (dateStr) => {
  if (!dateStr) return "";
  const str = dateStr instanceof Date ? dateStr.toISOString() : String(dateStr);
  const dateOnly = str.split("T")[0];
  return /^\d{4}-\d{2}-\d{2}$/.test(dateOnly) ? dateOnly : "";
};

export function useEditTeacher() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [alunosDisponiveis, setAlunosDisponiveis] = useState([]);

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    data_nascimento: "",
    telefone: "",
    endereco: "",
    data_contratacao: "",
    nivel_ensino: "",
    turno: "",
    salario: "",
    status: "ativo",
    alunos_ids: [],
  });

  // Carrega dados do professor e alunos disponíveis
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoadingData(true);
        const [resProf, resAlunos] = await Promise.all([
          api.get(`/professores/${id}`),
          api
            .get(`/alunos/disponiveis?professor_id=${id}`)
            .catch(() => ({ data: [] })),
        ]);

        const data = resProf.data;
        const alunosList = resAlunos.data || [];
        setAlunosDisponiveis(alunosList);

        const alunosVinculadosIds = data.alunos
          ? data.alunos.map((a) => a.id)
          : data.professores_alunos
            ? data.professores_alunos.map((pa) => pa.aluno_id || pa.aluno?.id)
            : [];

        setFormData({
          ...data,
          nome: data.nome || "",
          email: data.email || data.user?.email || "",
          telefone: maskPhone(data.telefone || ""),
          endereco: data.endereco || "",
          nivel_ensino: data.nivel_ensino || "",
          turno: data.turno || "",
          salario: data.salario || "",
          status: data.status || "ativo",
          data_nascimento: formatToInputDate(data.data_nascimento),
          data_contratacao: formatToInputDate(data.data_contratacao),
          alunos_ids: alunosVinculadosIds.filter(Boolean),
        });
      } catch (error) {
        console.error("❌ Erro ao buscar dados do professor:", error);
        toast.error("Erro ao carregar dados do professor.");
        navigate("/app/professores");
      } finally {
        setIsLoadingData(false);
      }
    }

    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "telefone") {
      newValue = maskPhone(value);
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleAlunoToggle = (alunoId) => {
    setFormData((prev) => {
      const jaSelecionado = prev.alunos_ids.includes(alunoId);
      return {
        ...prev,
        alunos_ids: jaSelecionado
          ? prev.alunos_ids.filter((aId) => aId !== alunoId)
          : [...prev.alunos_ids, alunoId],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nome.trim()) return toast.warn("Nome é obrigatório");
    if (!formData.salario) return toast.warn("Salário é obrigatório");

    setIsSaving(true);

    try {
      const payload = {
        ...formData,
        email: formData.email ? formData.email.trim().toLowerCase() : undefined,
        salario: parseFloat(formData.salario),
        alunos_ids: formData.alunos_ids,
      };

      await api.put(`/professores/${id}`, payload);
      toast.success("Professor(a) atualizado(a) com sucesso!");
      navigate("/app/professores");
    } catch (error) {
      console.error("❌ Erro ao atualizar professor:", error);
      const msg = error.response?.data?.error || "Erro ao salvar alterações.";
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    id,
    formData,
    alunosDisponiveis,
    isLoadingData,
    isSaving,
    handleChange,
    handleAlunoToggle,
    handleSubmit,
    navigate,
  };
}
