import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { Check, CheckCheck, FileText, Save, X } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";

dayjs.locale("pt-br");

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

const OPCOES = [
  { valor: "presente", rotulo: "Presente", Icon: Check, ativo: "bg-[#E3F4EA] text-[#1F7A52] border-[#1F7A52]" },
  { valor: "falta", rotulo: "Faltou", Icon: X, ativo: "bg-[#FBE7E4] text-[#A8322B] border-[#A8322B]" },
  { valor: "falta_justificada", rotulo: "Justificada", Icon: FileText, ativo: "bg-[#FDF1DC] text-[#8A5300] border-[#8A5300]" },
];

export default function Presenca() {
  const { user } = useAuth();
  const role = user?.role || JSON.parse(localStorage.getItem("user") || "{}")?.role;
  const hoje = dayjs().format("YYYY-MM-DD");
  const [data, setData] = useState(hoje);
  const [alunos, setAlunos] = useState([]);
  const [editavel, setEditavel] = useState(true);
  const [marcas, setMarcas] = useState({}); // situação atual na tela
  const [salvas, setSalvas] = useState({}); // situação já gravada
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      const { data: r } = await api.get("/presencas/dia", { params: { data } });
      const atual = Object.fromEntries(r.alunos.filter((a) => a.situacao).map((a) => [a.id, a.situacao]));
      setAlunos(r.alunos);
      setEditavel(r.editavel);
      setMarcas(atual);
      setSalvas(atual);
    } catch (error) {
      toast.error(error.response?.data?.message || "Não foi possível carregar a lista de presença.");
    } finally {
      setCarregando(false);
    }
  }, [data]);
  useEffect(() => {
    carregar();
  }, [carregar]);

  const alterados = useMemo(() => Object.keys(marcas).filter((id) => marcas[id] !== salvas[id]), [marcas, salvas]);
  const contagem = (s) => Object.values(marcas).filter((v) => v === s).length;

  const marcar = (id, situacao) => editavel && setMarcas((m) => ({ ...m, [id]: situacao }));
  const salvar = async () => {
    setSalvando(true);
    try {
      await api.put("/presencas", {
        data,
        itens: alterados.map((id) => ({ aluno_id: Number(id), situacao: marcas[id] })),
      });
      toast.success("Presença salva.");
      await carregar();
    } catch (error) {
      toast.error(error.response?.data?.message || "Não foi possível salvar a presença.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Container>
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-bold tracking-wider uppercase text-blue-700 capitalize">
            {dayjs(data).format("dddd, D [de] MMMM")}
          </p>
          <Title level={1} className="!mb-0">Presença</Title>
        </div>
        {role === "admin" && (
          <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brown">
            Data
            <input
              type="date"
              max={hoje}
              value={data}
              onChange={(e) => e.target.value && setData(e.target.value)}
              className="min-h-11 px-3.5 bg-white border border-slate-300 rounded-[10px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
          </label>
        )}
      </header>

      {!editavel && !carregando && (
        <p className="mb-4 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          Esta data só pode ser consultada. A presença é registrada no próprio dia; para corrigir outra data, procure a administração.
        </p>
      )}

      <section className={`${CARD} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <p className="text-sm text-slate-600">
            <b className="text-[#1F7A52]">{contagem("presente")}</b> presentes ·{" "}
            <b className="text-[#A8322B]">{contagem("falta")}</b> faltas ·{" "}
            <b className="text-[#8A5300]">{contagem("falta_justificada")}</b> justificadas
          </p>
          {editavel && alunos.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMarcas(Object.fromEntries(alunos.map((a) => [a.id, marcas[a.id] ?? "presente"])))}
            >
              <CheckCheck className="w-4 h-4" /> Presente para quem falta marcar
            </Button>
          )}
        </div>

        {carregando ? (
          <p className="p-8 text-slate-400 animate-pulse">Carregando alunos…</p>
        ) : alunos.length === 0 ? (
          <p className="p-10 text-center text-slate-500">Nenhum aluno ativo para marcar presença.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {alunos.map((a) => (
              <li key={a.id} className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 sm:px-5 py-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {a.foto_url ? (
                    <img src={a.foto_url} alt="" className="w-10 h-10 shrink-0 rounded-full object-cover bg-slate-100" />
                  ) : (
                    <span className="w-10 h-10 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-extrabold">
                      {a.nome.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-slate-800 truncate">{a.nome}</p>
                    <p className="text-[13px] text-slate-500 truncate capitalize">{[a.serie, a.turno].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:w-[360px]" role="group" aria-label={`Presença de ${a.nome}`}>
                  {OPCOES.map(({ valor, rotulo, Icon, ativo }) => {
                    const selecionado = marcas[a.id] === valor;
                    return (
                      <button
                        key={valor}
                        type="button"
                        disabled={!editavel}
                        aria-pressed={selecionado}
                        onClick={() => marcar(a.id, valor)}
                        className={`min-h-11 rounded-[10px] border text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition disabled:cursor-default ${
                          selecionado ? ativo : "bg-white border-slate-300 text-slate-500 hover:bg-slate-50"
                        }`}
                      >
                        <Icon className="w-4 h-4" /> {rotulo}
                      </button>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
        )}

        {editavel && alunos.length > 0 && (
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200">
            <span className="text-sm text-slate-500">
              {alterados.length ? `${alterados.length} alteração(ões) para salvar` : "Tudo salvo"}
            </span>
            <Button disabled={!alterados.length} isLoading={salvando} onClick={salvar}>
              <Save className="w-5 h-5" /> Salvar presença
            </Button>
          </div>
        )}
      </section>
    </Container>
  );
}
