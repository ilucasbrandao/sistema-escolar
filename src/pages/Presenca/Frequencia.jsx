import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import * as XLSX from "xlsx";
import { ChevronDown, ChevronLeft, ChevronRight, Download } from "lucide-react";
import api from "../../services/api";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";

dayjs.locale("pt-br");

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";
const COR = { presente: "bg-[#E3F4EA] text-[#1F7A52]", falta: "bg-[#FBE7E4] text-[#A8322B]", falta_justificada: "bg-[#FDF1DC] text-[#8A5300]" };
const LETRA = { presente: "P", falta: "F", falta_justificada: "J" };

export default function Frequencia() {
  const [mes, setMes] = useState(dayjs().month() + 1);
  const [ano, setAno] = useState(dayjs().year());
  const [dados, setDados] = useState(null);
  const [aberto, setAberto] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      const { data } = await api.get("/presencas/frequencia", { params: { mes, ano } });
      setDados(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Não foi possível carregar a frequência.");
    } finally {
      setCarregando(false);
    }
  }, [mes, ano]);
  useEffect(() => {
    carregar();
  }, [carregar]);

  const mudarMes = (d) => {
    const nova = dayjs(`${ano}-${mes}-01`).add(d, "month");
    setMes(nova.month() + 1);
    setAno(nova.year());
    setAberto(null);
  };

  const exportar = () => {
    if (!dados?.alunos.length) return toast.info("Não há registros neste mês.");
    const linhas = dados.alunos.map((a) => ({
      Aluno: a.nome,
      Série: a.serie || "",
      Turno: a.turno || "",
      "Aulas registradas": a.aulas_registradas,
      Presenças: a.presentes,
      Faltas: a.faltas,
      "Faltas justificadas": a.faltas_justificadas,
      "% de presença": a.percentual_presenca / 100,
    }));
    const planilha = XLSX.utils.json_to_sheet(linhas);
    linhas.forEach((_, i) => {
      const celula = planilha[`H${i + 2}`];
      if (celula) celula.z = "0.0%";
    });
    planilha["!cols"] = [{ wch: 30 }, { wch: 12 }, { wch: 10 }, { wch: 18 }, { wch: 11 }, { wch: 8 }, { wch: 19 }, { wch: 14 }];
    const livro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(livro, planilha, "Frequência");
    XLSX.writeFile(livro, `Frequencia_${ano}-${String(mes).padStart(2, "0")}.xlsx`);
  };

  const tituloMes = dayjs(`${ano}-${mes}-01`).format("MMMM [de] YYYY");

  return (
    <Container>
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Title level={1} className="!mb-0">Frequência</Title>
          <p className="text-sm text-slate-500 mt-1">Presenças registradas pelos professores, por aluno.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button type="button" onClick={() => mudarMes(-1)} aria-label="Mês anterior" className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="min-h-11 min-w-[170px] px-4 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white font-bold text-brown capitalize">
            {tituloMes}
          </span>
          <button type="button" onClick={() => mudarMes(1)} aria-label="Próximo mês" className="h-11 w-11 flex items-center justify-center rounded-[10px] border border-slate-300 bg-white text-brown hover:bg-slate-50">
            <ChevronRight className="w-5 h-5" />
          </button>
          <Button variant="outline" onClick={exportar}>
            <Download className="w-5 h-5" /> Exportar
          </Button>
        </div>
      </header>

      {dados?.resumo?.percentual_presenca != null && (
        <p className="mb-4 text-sm text-slate-600">
          Presença geral do mês: <b className="text-brown">{dados.resumo.percentual_presenca}%</b> em {dados.resumo.alunos_com_registro} aluno(s) com registro.
        </p>
      )}

      <section className={`${CARD} overflow-hidden`}>
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3.5 bg-slate-100 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase tracking-wider">
          <span className="col-span-4">Aluno</span>
          <span className="col-span-2 text-center">Aulas</span>
          <span className="col-span-2 text-center">Presenças</span>
          <span className="col-span-2 text-center">Faltas</span>
          <span className="col-span-2 text-right">% presença</span>
        </div>
        {carregando ? (
          <p className="p-10 text-center text-slate-400 animate-pulse">Carregando frequência…</p>
        ) : !dados?.alunos.length ? (
          <p className="p-10 text-center text-slate-500">Nenhuma presença registrada neste mês.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {dados.alunos.map((a) => (
              <li key={a.aluno_id}>
                <button
                  type="button"
                  onClick={() => setAberto(aberto === a.aluno_id ? null : a.aluno_id)}
                  aria-expanded={aberto === a.aluno_id}
                  className="w-full grid grid-cols-12 gap-x-4 gap-y-1 px-5 py-3 text-sm items-center text-left hover:bg-slate-50 transition"
                >
                  <span className="col-span-8 md:col-span-4 font-bold text-slate-800 truncate">
                    {a.nome}
                    {a.status === "inativo" && <span className="ml-2 text-xs font-semibold text-slate-400">inativo</span>}
                  </span>
                  <span className="hidden md:block col-span-2 text-center tabular-nums">{a.aulas_registradas}</span>
                  <span className="hidden md:block col-span-2 text-center tabular-nums text-[#1F7A52] font-semibold">{a.presentes}</span>
                  <span className="hidden md:block col-span-2 text-center tabular-nums text-[#A8322B] font-semibold">
                    {a.faltas + a.faltas_justificadas}
                    {a.faltas_justificadas > 0 && <span className="text-slate-400 font-normal"> ({a.faltas_justificadas} just.)</span>}
                  </span>
                  <span className="col-span-4 md:col-span-2 flex items-center justify-end gap-2 font-extrabold tabular-nums text-brown">
                    {a.percentual_presenca}%
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition ${aberto === a.aluno_id ? "rotate-180" : ""}`} />
                  </span>
                  <span className="col-span-12 md:hidden text-[13px] text-slate-500">
                    {a.presentes} presenças · {a.faltas + a.faltas_justificadas} faltas · {a.aulas_registradas} aulas
                  </span>
                </button>
                {aberto === a.aluno_id && (
                  <div className="px-5 pb-4 flex flex-wrap gap-2">
                    {a.dias.map((d) => (
                      <span key={d.data} className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[13px] font-bold ${COR[d.situacao]}`}>
                        {dayjs(d.data).format("DD/MM")} <b>{LETRA[d.situacao]}</b>
                      </span>
                    ))}
                    <p className="w-full text-xs text-slate-400">P = presente · F = falta · J = falta justificada</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
