import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Trash2, ChevronLeftIcon } from "lucide-react";
import dayjs from "dayjs";
import api from "../../services/api";
import { Container, Paragraph, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { ConfirmarSenhaModal } from "../../components/ConfirmarSenhaModal";
import { formatarParaBRL } from "../../utils/format";

function formatarDataLegivel(dataISO) {
  if (!dataISO) return "—";
  const d = dayjs(String(dataISO).split("T")[0]);
  return d.isValid() ? d.format("DD/MM/YYYY") : "—";
}

function Linha({ rotulo, valor }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-slate-100 last:border-0">
      <span className="text-sm font-semibold text-slate-500">{rotulo}</span>
      <span className="text-base font-bold text-slate-800 tabular-nums text-right">{valor}</span>
    </div>
  );
}

export default function VisualizarDespesa() {
  const navigate = useNavigate();
  const { professorId, despesaId } = useParams();
  const voltarPara = professorId ? `/app/professores/${professorId}` : "/app/lancamentos";
  const [item, setItem] = useState(null);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const response = await api.get(professorId ? `/despesa/professor/${professorId}/${despesaId}` : `/despesa/${despesaId}`);
        setItem(response.data);
      } catch (error) {
        console.error("Erro ao buscar a despesa:", error);
        setErro(error.response?.data?.message || "Não foi possível carregar a despesa.");
      }
    }
    carregar();
  }, [professorId, despesaId]);

  async function excluir(senha) {
    await api.delete(`/despesa/${despesaId}`, { data: { senha } });
    toast.success("Despesa excluída.");
    setConfirmando(false);
    navigate(voltarPara);
  }

  if (erro) {
    return (
      <Container>
        <Paragraph muted>{erro}</Paragraph>
        <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
          Voltar
        </Button>
      </Container>
    );
  }

  if (!item) {
    return (
      <Container className="flex justify-center items-center h-full">
        <Paragraph muted>Carregando…</Paragraph>
      </Container>
    );
  }

  return (
    <Container>
      <header className="mb-6 flex items-start justify-between gap-3">
        <div>
          <Button
            onClick={() => navigate(voltarPara)}
            variant="ghost"
            size="sm"
            className="pl-0 text-slate-500 mb-1"
          >
            <ChevronLeftIcon className="w-5 h-5" /> Voltar
          </Button>
          <Title level={1} className="!mb-0">
            Despesa
          </Title>
        </div>
        <Button
          onClick={() => setConfirmando(true)}
          variant="outline"
          className="text-rose-600 border-rose-200 hover:bg-rose-50"
          aria-label="Excluir a despesa"
        >
          <Trash2 className="w-5 h-5" />
          <span className="hidden sm:inline">Excluir</span>
        </Button>
      </header>

      <div className="max-w-xl bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] px-5">
        <Linha rotulo="Valor" valor={item.valor ? formatarParaBRL(Number(item.valor)) : "R$ —"} />
        <Linha rotulo="Data do pagamento" valor={formatarDataLegivel(item.data_pagamento)} />
        <Linha rotulo="Mês de referência" valor={`${String(item.mes_referencia ?? "").padStart(2, "0")}/${item.ano_referencia ?? ""}`} />
        {item.descricao ? <Linha rotulo="Descrição" valor={item.descricao} /> : null}
      </div>

      <ConfirmarSenhaModal
        aberto={confirmando}
        titulo="Excluir a despesa?"
        descricao="Esta ação não pode ser desfeita. Digite sua senha para confirmar."
        textoConfirmar="Excluir"
        onConfirmar={excluir}
        onCancelar={() => setConfirmando(false)}
      />
    </Container>
  );
}
