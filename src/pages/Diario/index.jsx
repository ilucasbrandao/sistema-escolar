import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Container } from "../../components/Container";
import { useDiario } from "../../hooks/useDiario";
import { Button } from "../../components/Button";
import { TimelineCard } from "./components/TimelineCard";
import { ModalFeedback } from "./components/ModalFeedback";
import { Plus, FileText } from "lucide-react";

export default function Diario() {
    const { id } = useParams();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const canManage = ["admin", "professor"].includes(user.role);

    const {
        feedbacks, loading, isModalOpen, setIsModalOpen, sending,
        form, setForm, handleFileSelect, removeFile, handleSave,
        previewUrls, editingId, setEditingId, initialFormState, handleCiente
    } = useDiario(id);

    // Dados do aluno para o cabeçalho (se não houver permissão, o cabeçalho mostra só o título)
    const [aluno, setAluno] = useState(null);
    useEffect(() => {
        api.get(`/alunos/${id}`).then(({ data }) => setAluno(data)).catch(() => setAluno(null));
    }, [id]);
    const detalhes = aluno
        ? [aluno.serie, aluno.turno, aluno.professores_alunos?.[0]?.professor?.nome && `Professor(a) ${aluno.professores_alunos[0].professor.nome}`]
              .filter(Boolean)
              .join(" · ")
        : "";

    const handleOpenEdit = (item) => {
        // Mantemos a compatibilidade: se for um registro antigo, limpamos o parecer_geral
        const { parecer_geral, ...psicoFiltrado } = item.avaliacao_psico || {};

        setForm({
            bimestre: item.bimestre,
            // 🆕 Novo campo unificado de texto descritivo
            parecer_atendimento: item.parecer_atendimento || "",
            pedagogico: item.avaliacao_pedagogica || {},
            psico: psicoFiltrado,
            fotos: item.fotos || [],
            observacao: item.observacao || ""
        });
        setEditingId(item.id);
        setIsModalOpen(true);
    };

    return (
        <Container>
            <nav className="text-sm font-semibold text-slate-500 mb-4">
                <button type="button" onClick={() => navigate(-1)} className="hover:text-blue-600">Diário</button>
                {aluno && (
                    <>
                        <span className="mx-1.5">/</span>
                        <span className="text-slate-800">{aluno.nome}</span>
                    </>
                )}
            </nav>

            <header className="bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
                {aluno && (
                    aluno.foto_url ? (
                        <img src={aluno.foto_url} alt="" className="w-14 h-14 shrink-0 rounded-full object-cover bg-slate-100" />
                    ) : (
                        <span className="w-14 h-14 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-xl font-extrabold">
                            {aluno.nome.charAt(0).toUpperCase()}
                        </span>
                    )
                )}
                <div className="flex-1 min-w-0">
                    <h1 className="text-2xl font-extrabold text-brown leading-tight">{aluno ? aluno.nome : "Diário escolar"}</h1>
                    {detalhes && <p className="text-sm text-slate-500 mt-1">{detalhes}</p>}
                </div>
                {canManage && (
                    <Button onClick={() => { setForm(initialFormState); setEditingId(null); setIsModalOpen(true); }}>
                        <Plus size={20} /> Novo parecer
                    </Button>
                )}
            </header>

            <main className="pb-20">
                {loading ? (
                    <div className="flex justify-center p-10">
                        <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-t-blue-500"></div>
                    </div>
                ) : feedbacks.length === 0 ? (
                    <div className="bg-white rounded-2xl p-16 text-center border border-dashed border-slate-300">
                        <FileText className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-slate-700">Nenhum parecer encontrado</h3>
                        <p className="text-sm text-slate-500 mt-1">Este aluno ainda não possui pareceres registrados.</p>
                    </div>
                ) : (
                    feedbacks.map(item => (
                        <TimelineCard
                            key={item.id}
                            item={item}
                            canManage={canManage}
                            isResponsavel={user.role === "responsavel"}
                            onEdit={() => handleOpenEdit(item)}
                            onCiente={() => handleCiente(item.id)}
                        />
                    ))
                )}
            </main>

            {isModalOpen && (
                <ModalFeedback
                    editingId={editingId}
                    form={form}
                    setForm={setForm}
                    previewUrls={previewUrls}
                    handleFileSelect={handleFileSelect}
                    removeFile={removeFile}
                    onSave={handleSave}
                    onClose={() => setIsModalOpen(false)}
                    sending={sending}
                />
            )}
        </Container>
    );
}
