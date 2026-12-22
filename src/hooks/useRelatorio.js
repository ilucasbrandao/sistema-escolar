import * as XLSX from "xlsx";
import api from "../services/api";
import { toast } from "react-toastify";
import dayjs from "dayjs";

export function useRelatorios() {
  const exportarAlunosAtivos = async () => {
    try {
      toast.info("Gerando relatório...");
      const { data } = await api.get("/alunos");

      // 1. Filtramos apenas os ativos
      const alunosAtivos = data.filter((aluno) => aluno.status === "ativo");

      // 2. Formatamos os dados para o Excel (Colunas bonitinhas)
      const dadosFormatados = alunosAtivos.map((aluno) => ({
        "Nome do Aluno": aluno.nome.toUpperCase(),
        Série: aluno.serie || "Não informada",
        Turno: aluno.turno || "Não informado",
        Responsável: aluno.responsavel,
        Telefone: aluno.telefone || "—",
        "Data de Matrícula": dayjs(aluno.data_matricula).format("DD/MM/YYYY"),
      }));

      // 3. Criamos a planilha
      const worksheet = XLSX.utils.json_to_sheet(dadosFormatados);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Alunos Ativos");

      // 4. Ajuste de largura das colunas (opcional, mas profissional)
      worksheet["!cols"] = [
        { wch: 35 }, // Nome
        { wch: 20 }, // Série
        { wch: 15 }, // Turno
        { wch: 25 }, // Responsável
        { wch: 20 }, // Telefone
        { wch: 18 }, // Matrícula
      ];

      // 5. Gera o arquivo e inicia o download
      const dataHoje = dayjs().format("DD-MM-YYYY");
      XLSX.writeFile(workbook, `Relacao_Alunos_Ativos_${dataHoje}.xlsx`);

      toast.success("Relatório baixado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório.");
    }
  };

  const baixar = (linhas, aba, arquivo, cols) => {
    const ws = XLSX.utils.json_to_sheet(linhas);
    if (cols) ws["!cols"] = cols.map((wch) => ({ wch }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, aba);
    XLSX.writeFile(wb, `${arquivo}_${dayjs().format("DD-MM-YYYY")}.xlsx`);
  };

  const exportarInadimplencia = async () => {
    try {
      toast.info("Gerando relatório...");
      const hoje = dayjs();
      const { data } = await api.get("/dashboard", {
        params: { mes: hoje.month() + 1, ano: hoje.year() },
      });
      const lista = data.inadimplentes || [];
      if (!lista.length) {
        toast.success("Nenhum aluno em atraso neste mês.");
        return;
      }
      baixar(
        lista.map((a) => ({
          Aluno: a.nome,
          Telefone: a.telefone || "—",
          Vencimento: a.vencimento ? dayjs(String(a.vencimento).split("T")[0]).format("DD/MM/YYYY") : "—",
          "Dias de atraso": a.dias_atraso,
          Valor: Number(a.valor_mensalidade) || 0,
        })),
        "Inadimplência",
        "Inadimplencia_do_Mes",
        [35, 18, 14, 14, 14],
      );
      toast.success("Relatório baixado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório.");
    }
  };

  const exportarReceitasDespesas = async () => {
    try {
      toast.info("Gerando relatório...");
      const hoje = dayjs();
      const { data } = await api.get("/lancamentos", {
        params: {
          inicio: hoje.startOf("month").format("YYYY-MM-DD"),
          fim: hoje.endOf("month").format("YYYY-MM-DD"),
        },
      });
      const lista = data.lancamentos || [];
      if (!lista.length) {
        toast.info("Sem lançamentos neste mês.");
        return;
      }
      baixar(
        lista.map((l) => ({
          Data: dayjs(l.data).format("DD/MM/YYYY"),
          Tipo: l.tipo === "receita" ? "Entrada" : "Saída",
          Descrição: l.descricao || "",
          "Aluno / Professor": l.tipo === "receita" ? l.nome_aluno || "" : l.nome_professor || "",
          Valor: l.tipo === "receita" ? Number(l.valor) : -Number(l.valor),
        })),
        "Receitas e despesas",
        "Receitas_e_Despesas",
        [14, 10, 35, 30, 14],
      );
      toast.success("Relatório baixado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao gerar relatório.");
    }
  };

  return { exportarAlunosAtivos, exportarInadimplencia, exportarReceitasDespesas };
}
