import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import {
  BookOpen,
  Camera,
  ChevronRight,
  CreditCard,
  Copy,
  KeyRound,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  UserX,
} from "lucide-react";
import api from "../../services/api";
import { formatarParaBRL } from "../../utils/format";
import { Button } from "../../components/Button";
import { Container } from "../../components/Container";
import { ConfirmDialog } from "../../components/ConfirmDialog";

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

const TONS = {
  ok: "bg-[#E3F4EA] text-[#1F7A52]",
  bad: "bg-[#FBE7E4] text-[#A8322B]",
  warn: "bg-[#FDF1DC] text-[#8A5300]",
  info: "bg-blue-50 text-blue-700",
  mute: "bg-slate-100 text-slate-600",
};

const Chip = ({ children, tom = "mute" }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[13px] font-bold ${TONS[tom]}`}
  >
    {children}
  </span>
);

const InfoRow = ({ label, value }) => (
  <div className="flex items-start justify-between gap-4 py-3 border-b border-slate-100 last:border-0">
    <span className="text-sm font-semibold text-slate-500 shrink-0">
      {label}
    </span>
    <span className="text-[15px] font-semibold text-slate-800 text-right break-words min-w-0">
      {value || "—"}
    </span>
  </div>
);

const dia = (iso) =>
  iso ? dayjs(String(iso).split("T")[0]).format("DD/MM/YYYY") : "—";
const anosDe = (iso) =>
  iso ? dayjs().diff(dayjs(String(iso).split("T")[0]), "year") : null;

// Diálogo simples (confirmação e resultado da redefinição de senha)
function Dialogo({ aberto, titulo, children, acoes }) {
  if (!aberto) return null;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="w-full max-w-md rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(42,33,24,0.25)] flex flex-col gap-4">
        <h3 className="text-xl font-extrabold text-brown">{titulo}</h3>
        <div className="text-[15px] text-slate-600 leading-relaxed">
          {children}
        </div>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-1">
          {acoes}
        </div>
      </div>
    </div>
  );
}

export default function VisualizarDados() {
  const navigate = useNavigate();
  const { id } = useParams();
  const inputFoto = useRef(null);
  const [student, setStudent] = useState(null);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [ultimoAcesso, setUltimoAcesso] = useState(null);
  const [situacao, setSituacao] = useState(null);
  const [atraso, setAtraso] = useState(null);
  const [aba, setAba] = useState("resumo");
  const [erro, setErro] = useState("");
  const [enviandoFoto, setEnviandoFoto] = useState(false);
  const [confirmaSenha, setConfirmaSenha] = useState(false);
  const [resetando, setResetando] = useState(false);
  const [senhaTemp, setSenhaTemp] = useState(null);
  const [dialogoCadastro, setDialogoCadastro] = useState(null); // 'status' | 'excluir'
  const [processandoCadastro, setProcessandoCadastro] = useState(false);

  const carregar = useCallback(async () => {
    try {
      const { data } = await api.get(`/alunos/${id}`);
      setStudent(data);
      setMovimentacoes(data.movimentacoes || []);
      setUltimoAcesso(
        data.responsaveis_alunos?.[0]?.responsavel?.ultimo_acesso,
      );
    } catch (error) {
      console.error("Erro:", error);
      setErro(
        error.response?.data?.message || "Não foi possível carregar o aluno.",
      );
    }
  }, [id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  // Situação da mensalidade do mês (só a administração tem acesso ao dashboard)
  useEffect(() => {
    const alvo = Number(id);
    api
      .get("/dashboard")
      .then(({ data }) => {
        const devedor = (data.inadimplentes || []).find((a) => a.id === alvo);
        if (devedor) {
          setSituacao({ texto: "Em atraso", tom: "bad" });
          setAtraso(devedor);
        }
        else if ((data.em_tolerancia || []).some((a) => a.id === alvo))
          setSituacao({ texto: "Em tolerância", tom: "warn" });
        else if ((data.pagos_ids || []).includes(alvo))
          setSituacao({ texto: "Mensalidade em dia", tom: "ok" });
      })
      .catch(() => {
        setSituacao(null);
        setAtraso(null);
      });
  }, [id]);

  const abrirWhatsapp = (texto) => {
    if (!student.telefone) {
      toast.warn("O aluno não possui telefone cadastrado.");
      return;
    }
    const phone = student.telefone.replace(/\D/g, "");
    window.open(
      `https://wa.me/55${phone}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`,
      "_blank",
    );
  };

  const enviarRecibo = (pagamento) => {
    const anoRef =
      pagamento.ano_referencia ||
      dayjs(pagamento.data_pagamento).format("YYYY");
    abrirWhatsapp(
      `Olá, *${student.responsavel}*! \n\nConfirmamos o recebimento do pagamento referente ao aluno(a) *${student.nome}*.\n\n💰 Valor: *${formatarParaBRL(pagamento.valor)}*\n📅 Referência: *${pagamento.mes_referencia}/${anoRef}*\n✅ Status: Pago\n\nAtenciosamente,\n*Espaço Ao Pé da Letra*`,
    );
  };

  const trocarFoto = async (e) => {
    const arquivo = e.target.files?.[0];
    e.target.value = "";
    if (!arquivo) return;
    if (arquivo.size > 5 * 1024 * 1024)
      return toast.warn("A foto deve ter no máximo 5MB.");
    const formData = new FormData();
    formData.append("foto", arquivo);
    try {
      setEnviandoFoto(true);
      await api.patch(`/alunos/${id}/foto`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Foto atualizada.");
      await carregar();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Não foi possível atualizar a foto.",
      );
    } finally {
      setEnviandoFoto(false);
    }
  };

  const alterarStatusAluno = async () => {
    const novo = student.status === "ativo" ? "inativo" : "ativo";
    try {
      setProcessandoCadastro(true);
      await api.patch(`/alunos/${id}/status`, { status: novo });
      toast.success(
        novo === "inativo" ? "Aluno inativado." : "Aluno reativado.",
      );
      setDialogoCadastro(null);
      await carregar();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Não foi possível alterar a situação do aluno.",
      );
    } finally {
      setProcessandoCadastro(false);
    }
  };

  const excluirAluno = async () => {
    try {
      setProcessandoCadastro(true);
      await api.delete(`/alunos/${id}`);
      toast.success("Cadastro excluído.");
      navigate("/app/alunos");
    } catch (error) {
      setDialogoCadastro(null);
      toast.error(
        error.response?.data?.message ||
          "Não foi possível excluir. Alunos com mensalidades registradas devem ser apenas inativados.",
      );
    } finally {
      setProcessandoCadastro(false);
    }
  };

  const redefinirSenha = async () => {
    try {
      setResetando(true);
      const { data } = await api.post("/usuarios/redefinir-senha", {
        email: student.email_responsavel,
      });
      setConfirmaSenha(false);
      setSenhaTemp(data.acesso);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Não foi possível redefinir a senha.",
      );
    } finally {
      setResetando(false);
    }
  };

  if (erro) {
    return (
      <Container>
        <p className="text-slate-600">{erro}</p>
      </Container>
    );
  }
  if (!student) {
    return (
      <Container>
        <p className="text-slate-400 animate-pulse">Carregando perfil…</p>
      </Container>
    );
  }

  const premium = student.plano === "premium";
  const ativo = student.status === "ativo";
  const anos = anosDe(student.data_nascimento);
  const professor = student.professores_alunos?.[0]?.professor?.nome;
  const turnoHorario = [student.turno, student.horario_atendimento]
    .filter(Boolean)
    .join(" · ");
  const nascimento = student.data_nascimento
    ? `${dia(student.data_nascimento)}${anos != null ? ` · ${anos} anos` : ""}`
    : "";

  const linhaMensalidade = (mov) => {
    const idMov = mov.id_mensalidade ?? mov.id;
    const ano = mov.ano_referencia || dayjs(mov.data_pagamento).format("YYYY");
    return (
      <li key={idMov} className="flex items-center gap-3 sm:gap-4 py-3">
        <div className="w-20 font-extrabold text-brown tabular-nums">
          {String(mov.mes_referencia).padStart(2, "0")}/{ano}
        </div>
        <div className="flex-1 min-w-0 text-sm text-slate-500 truncate">
          Pago em {dia(mov.data_pagamento)}
        </div>
        <b className="tabular-nums text-slate-800">
          {formatarParaBRL(mov.valor)}
        </b>
        <span className="hidden sm:block w-24 text-right">
          <Chip tom="ok">Pago</Chip>
        </span>
        <button
          type="button"
          onClick={() => enviarRecibo(mov)}
          aria-label="Enviar recibo pelo WhatsApp"
          className="h-11 w-11 flex items-center justify-center rounded-lg text-slate-500 hover:bg-[#E3F4EA] hover:text-[#1F7A52]"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => navigate(`/app/lancamentos/receitas/${idMov}`)}
          aria-label="Ver detalhes da mensalidade"
          className="h-11 w-11 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </li>
    );
  };

  const linhaAtraso = atraso && (
    <li key="atraso" className="flex items-center gap-3 sm:gap-4 py-3">
      <div className="w-20 font-extrabold text-brown tabular-nums">
        {dayjs().format("MM/YYYY")}
      </div>
      <div className="flex-1 min-w-0 text-sm text-slate-500 truncate">
        Venceu em {dayjs(String(atraso.vencimento).split("T")[0]).format("DD/MM")}
        {" · "}
        {atraso.dias_atraso} dia{atraso.dias_atraso !== 1 ? "s" : ""}
      </div>
      <b className="tabular-nums text-slate-800">
        {formatarParaBRL(atraso.valor_mensalidade)}
      </b>
      <span className="hidden sm:block w-24 text-right">
        <Chip tom="bad">Em atraso</Chip>
      </span>
    </li>
  );

  const blocoMensalidades = (lista, titulo) => (
    <section className={`${CARD} p-5 sm:p-6`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <h2 className="text-lg font-extrabold text-brown">{titulo}</h2>
        <Button
          onClick={() =>
            navigate(`/app/lancamentos/receitas?alunoId=${student.id}`)
          }
        >
          <Plus className="w-5 h-5" /> Lançar mensalidade
        </Button>
      </div>
      {lista.length === 0 && !atraso ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
          <CreditCard className="w-10 h-10 mb-2 opacity-60" />
          <p>Nenhum pagamento registrado.</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {linhaAtraso}
          {lista.map(linhaMensalidade)}
        </ul>
      )}
    </section>
  );

  return (
    <Container>
      <nav className="text-sm font-semibold text-slate-500 mb-4">
        <button
          type="button"
          onClick={() => navigate("/app/alunos")}
          className="hover:text-blue-600"
        >
          Alunos
        </button>
        <span className="mx-1.5">/</span>
        <span className="text-slate-800">{student.nome}</span>
      </nav>

      {/* Cabeçalho */}
      <section
        className={`${CARD} p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-6 mb-5`}
      >
        <div className="flex items-center gap-5 flex-1 min-w-0">
          <div className="relative shrink-0">
            {student.foto_url ? (
              <img
                src={student.foto_url}
                alt={`Foto de ${student.nome}`}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover bg-slate-100"
              />
            ) : (
              <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-3xl sm:text-4xl font-extrabold">
                {student.nome.charAt(0).toUpperCase()}
              </span>
            )}
            <button
              type="button"
              onClick={() => inputFoto.current?.click()}
              disabled={enviandoFoto}
              aria-label="Trocar foto do aluno"
              className="absolute -right-0.5 -bottom-0.5 w-9 h-9 rounded-full bg-white border border-slate-300 flex items-center justify-center text-brown hover:bg-slate-50 disabled:opacity-50"
            >
              <Camera className="w-[18px] h-[18px]" />
            </button>
            <input
              ref={inputFoto}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={trocarFoto}
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-brown leading-tight break-words">
              {student.nome}
            </h1>
            <div className="flex flex-wrap gap-2 mt-2.5">
              <Chip tom={ativo ? "ok" : "bad"}>
                {ativo ? "Ativo" : "Inativo"}
              </Chip>
              {student.serie && <Chip>{student.serie}</Chip>}
              {student.turno && <Chip>{turnoHorario}</Chip>}
              {premium && <Chip tom="info">Premium</Chip>}
              {situacao && <Chip tom={situacao.tom}>{situacao.texto}</Chip>}
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/app/diario/${id}`)}
          >
            <BookOpen className="w-5 h-5" /> Abrir diário
          </Button>
          <Button variant="pastelBlue" onClick={() => abrirWhatsapp("")}>
            <MessageCircle className="w-5 h-5" /> Falar com responsável
          </Button>
          <Button onClick={() => navigate(`/app/alunos/editar/${id}`)}>
            <Pencil className="w-5 h-5" /> Editar cadastro
          </Button>
        </div>
      </section>

      {/* Abas */}
      <div
        className="flex gap-1 sm:gap-2 border-b border-slate-300 mb-5 overflow-x-auto overflow-y-hidden"
        role="tablist"
      >
        {[
          { id: "resumo", rotulo: "Resumo" },
          { id: "mensalidades", rotulo: "Mensalidades" },
          { id: "cadastro", rotulo: "Cadastro completo" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={aba === t.id}
            onClick={() => setAba(t.id)}
            className={`px-4 py-3 text-[15px] whitespace-nowrap border-b-[3px] transition ${
              aba === t.id
                ? "border-blue-500 text-blue-700 font-extrabold"
                : "border-transparent text-slate-500 font-semibold hover:text-slate-800"
            }`}
          >
            {t.rotulo}
          </button>
        ))}
      </div>

      {aba === "resumo" && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
            <section className={`${CARD} p-5 sm:p-6`}>
              <h2 className="text-lg font-extrabold text-brown mb-1">
                Dados do aluno
              </h2>
              <InfoRow label="Nascimento" value={nascimento} />
              <InfoRow label="Série" value={student.serie} />
              <InfoRow label="Turno e horário" value={turnoHorario} />
              <InfoRow label="Professor" value={professor} />
              <InfoRow label="Matrícula" value={dia(student.data_matricula)} />
            </section>
            <section className={`${CARD} p-5 sm:p-6`}>
              <h2 className="text-lg font-extrabold text-brown mb-1">
                Responsável e acesso
              </h2>
              <InfoRow label="Nome" value={student.responsavel} />
              <InfoRow label="Telefone" value={student.telefone} />
              <InfoRow
                label="E-mail de acesso"
                value={student.email_responsavel}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                <span className="text-sm text-slate-500">
                  Último acesso:{" "}
                  {ultimoAcesso
                    ? dayjs(ultimoAcesso).format("DD/MM [às] HH:mm")
                    : "nunca acessou"}
                </span>
                {student.email_responsavel && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setConfirmaSenha(true)}
                  >
                    <KeyRound className="w-4 h-4" /> Redefinir senha
                  </Button>
                )}
              </div>
            </section>
          </div>
          {blocoMensalidades(
            movimentacoes.slice(0, 4),
            "Mensalidades recentes",
          )}
          {movimentacoes.length > 4 && (
            <button
              type="button"
              onClick={() => setAba("mensalidades")}
              className="mt-3 text-sm font-bold text-blue-700 hover:underline"
            >
              Ver todas as {movimentacoes.length} mensalidades
            </button>
          )}
        </>
      )}

      {aba === "mensalidades" &&
        blocoMensalidades(movimentacoes, "Mensalidades recebidas")}

      {aba === "cadastro" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section className={`${CARD} p-5 sm:p-6`}>
            <h2 className="text-lg font-extrabold text-brown mb-1">Aluno</h2>
            <InfoRow label="Nome completo" value={student.nome} />
            <InfoRow label="Nascimento" value={nascimento} />
            <InfoRow label="Série" value={student.serie} />
            <InfoRow label="Turno e horário" value={turnoHorario} />
            <InfoRow label="Professor" value={professor} />
            <InfoRow label="Situação" value={ativo ? "Ativo" : "Inativo"} />
            <InfoRow
              label="Matrícula"
              value={`#${String(student.id).padStart(4, "0")} · ${dia(student.data_matricula)}`}
            />
          </section>
          <section className={`${CARD} p-5 sm:p-6`}>
            <h2 className="text-lg font-extrabold text-brown mb-1">
              Responsável e financeiro
            </h2>
            <InfoRow label="Responsável" value={student.responsavel} />
            <InfoRow label="Telefone" value={student.telefone} />
            <InfoRow
              label="E-mail de acesso"
              value={student.email_responsavel}
            />
            <InfoRow label="Plano" value={premium ? "Premium" : "Básico"} />
            <InfoRow
              label="Mensalidade"
              value={formatarParaBRL(student.valor_mensalidade)}
            />
            <InfoRow
              label="Vencimento"
              value={
                student.dia_vencimento
                  ? `Todo dia ${student.dia_vencimento}`
                  : ""
              }
            />
          </section>
          <section className={`${CARD} p-5 sm:p-6 lg:col-span-2`}>
            <h2 className="text-lg font-extrabold text-brown mb-2">
              Observações
            </h2>
            <p className="text-[15px] text-slate-700 whitespace-pre-line">
              {student.observacao || "Nenhuma observação registrada."}
            </p>
          </section>
          <section className={`${CARD} p-5 sm:p-6 lg:col-span-2`}>
            <h2 className="text-lg font-extrabold text-brown mb-1">
              Situação do cadastro
            </h2>
            <p className="text-sm text-slate-500 mb-4">
              {ativo
                ? "Inativar tira o aluno da lista de ativos e da cobrança, sem apagar mensalidades nem pareceres."
                : "Este aluno está inativo. Reative para voltar à lista de ativos e à cobrança."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={() => setDialogoCadastro("status")}
              >
                {ativo ? (
                  <UserX className="w-5 h-5" />
                ) : (
                  <RotateCcw className="w-5 h-5" />
                )}
                {ativo ? "Inativar aluno" : "Reativar aluno"}
              </Button>
              <Button
                variant="danger"
                onClick={() => setDialogoCadastro("excluir")}
              >
                <Trash2 className="w-5 h-5" /> Excluir cadastro
              </Button>
            </div>
          </section>
        </div>
      )}

      <ConfirmDialog
        aberto={dialogoCadastro === "status"}
        titulo={
          ativo ? `Inativar ${student.nome}?` : `Reativar ${student.nome}?`
        }
        descricao={
          ativo
            ? "O aluno sai da lista de ativos e deixa de ser cobrado. Mensalidades, pareceres e demais dados continuam guardados, e você pode reativá-lo quando quiser."
            : "O aluno volta para a lista de ativos e para a cobrança das mensalidades."
        }
        textoConfirmar={ativo ? "Inativar" : "Reativar"}
        carregando={processandoCadastro}
        onConfirmar={alterarStatusAluno}
        onCancelar={() => setDialogoCadastro(null)}
      />

      <ConfirmDialog
        aberto={dialogoCadastro === "excluir"}
        titulo={`Excluir o cadastro de ${student.nome}?`}
        descricao="O cadastro, os pareceres do diário e os vínculos com professor e responsável serão apagados de vez. Não dá para desfazer. Se o aluno tiver mensalidades registradas, a exclusão é bloqueada: nesse caso, use Inativar."
        textoConfirmar="Excluir definitivamente"
        perigo
        carregando={processandoCadastro}
        onConfirmar={excluirAluno}
        onCancelar={() => setDialogoCadastro(null)}
      />

      <Dialogo
        aberto={confirmaSenha}
        titulo="Redefinir a senha do responsável?"
        acoes={
          <>
            <Button
              variant="outline"
              onClick={() => setConfirmaSenha(false)}
              disabled={resetando}
            >
              Cancelar
            </Button>
            <Button onClick={redefinirSenha} isLoading={resetando}>
              Redefinir senha
            </Button>
          </>
        }
      >
        A senha volta ao padrão (data de nascimento) e o responsável será
        desconectado de todos os aparelhos.
      </Dialogo>

      <Dialogo
        aberto={!!senhaTemp}
        titulo="Senha redefinida"
        acoes={<Button onClick={() => setSenhaTemp(null)}>Concluir</Button>}
      >
        <p>Passe estes dados ao responsável. Esta senha só aparece agora.</p>
        <div className="mt-3 rounded-xl bg-slate-100 p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-slate-500 truncate">
              {senhaTemp?.email}
            </p>
            <p className="text-lg font-extrabold text-slate-800 tabular-nums">
              {senhaTemp?.senhaTemporaria}
            </p>
          </div>
          <button
            type="button"
            aria-label="Copiar senha"
            onClick={() => {
              navigator.clipboard?.writeText(senhaTemp.senhaTemporaria);
              toast.success("Senha copiada.");
            }}
            className="h-11 w-11 shrink-0 flex items-center justify-center rounded-lg text-slate-600 hover:bg-white"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
      </Dialogo>
    </Container>
  );
}
