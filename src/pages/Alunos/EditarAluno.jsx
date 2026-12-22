import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { Breadcrumb, Secao, Linha, Campo, LayoutForm, LinhaInfo, inputCls } from "../../components/PaginaForm";
import { formatarParaBRL } from "../../utils/format";
import { Check, Camera, Loader2, Crown, UserX, RotateCcw } from "lucide-react";
import dayjs from "dayjs";
import { toast } from 'react-toastify';

// Função de máscara
const maskPhone = (value) => {
    if (!value) return "";
    return value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
};

// Formata data ISO para input date
const formatToInputDate = (isoString) => {
    if (!isoString) return "";
    return dayjs(isoString).format("YYYY-MM-DD");
};

export function EditarAluno() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [isLoadingData, setIsLoadingData] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [professoresList, setProfessoresList] = useState([]);
    const [enviandoFoto, setEnviandoFoto] = useState(false);
    const [dialogoStatus, setDialogoStatus] = useState(false);
    const [alterandoStatus, setAlterandoStatus] = useState(false);
    const inputFoto = useRef(null);

    // Estado Inicial
    const [formData, setFormData] = useState({
        nome: "",
        data_nascimento: "",
        responsavel: "",
        plano: "basico",
        email_responsavel: "",
        telefone: "",
        data_matricula: "",
        valor_mensalidade: "",
        dia_vencimento: "",
        serie: "",
        turno: "",
        horario_atendimento: "",
        professor_id: "",
        observacao: "",
        status: "ativo",
    });

    // 1. CARREGAR DADOS DO ALUNO E PROFESSORES
    useEffect(() => {
        async function loadData() {
            try {
                const [resAluno, resProfessores] = await Promise.all([
                    api.get(`/alunos/${id}`),
                    api.get("/professores").catch(() => ({ data: [] }))
                ]);

                const data = resAluno.data;
                const profsAtivos = (resProfessores.data || []).filter(p => p.status === "ativo");
                setProfessoresList(profsAtivos);

                // Identifica se existe um professor vinculado no array professores_alunos
                const profVinculadoId = data.professores_alunos?.[0]?.professor_id
                    || data.professor_id
                    || "";

                // Lógica para o dia de vencimento
                const diaVenc = data.dia_vencimento ? parseInt(data.dia_vencimento) : 5;
                const dataVencimentoFake = dayjs().date(diaVenc).format("YYYY-MM-DD");

                // Preenche o formulário
                setFormData({
                    ...data,
                    nome: data.nome || "",
                    responsavel: data.responsavel || "",
                    serie: data.serie || "",
                    turno: data.turno || "",
                    horario_atendimento: data.horario_atendimento || "",
                    professor_id: profVinculadoId,
                    observacao: data.observacao || "",
                    status: data.status || "ativo",
                    data_nascimento: formatToInputDate(data.data_nascimento),
                    data_matricula: formatToInputDate(data.data_matricula),
                    dia_vencimento: dataVencimentoFake,
                    telefone: maskPhone(data.telefone || ""),
                    plano: data.plano || "basico",
                    email_responsavel: data.email_responsavel || ""
                });

            } catch (error) {
                console.error("Erro ao carregar dados:", error);
                toast.error("Erro ao carregar dados do aluno.");
                navigate("/app/alunos");
            } finally {
                setIsLoadingData(false);
            }
        }
        loadData();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value;

        if (name === "telefone") {
            newValue = maskPhone(value);
        }

        setFormData(prev => ({ ...prev, [name]: newValue }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.nome.trim()) return toast.warn("Nome é obrigatório");
        if (!formData.responsavel.trim()) return toast.warn("Responsável é obrigatório");
        if (!formData.serie) return toast.warn("Série é obrigatória");
        if (!formData.turno) return toast.warn("Turno é obrigatório");

        if (formData.plano === 'premium' && !formData.email_responsavel) {
            return toast.warn("Email é obrigatório para o plano Premium!");
        }

        try {
            setIsSaving(true);

            const diaVencimento = dayjs(formData.dia_vencimento).date();

            const payload = {
                ...formData,
                valor_mensalidade: Number(formData.valor_mensalidade),
                dia_vencimento: diaVencimento.toString(),
                email_responsavel: formData.plano === 'basico' ? null : formData.email_responsavel,
                professor_id: formData.professor_id ? Number(formData.professor_id) : null,
            };

            await api.put(`/alunos/${id}`, payload);
            toast.success("Dados atualizados com sucesso!");
            navigate("/app/alunos");
        } catch (error) {
            console.error(error);
            toast.error("Erro ao salvar alterações.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoadingData) {
        return (
            <Container className="flex justify-center items-center h-screen">
                <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                    <span className="text-slate-500 font-medium text-sm">Carregando dados do aluno...</span>
                </div>
            </Container>
        );
    }

    const profAtual = professoresList.find((p) => String(p.id) === String(formData.professor_id));
    const ativo = formData.status === "ativo";

    const enviarFoto = async (e) => {
        const arquivo = e.target.files?.[0];
        e.target.value = "";
        if (!arquivo) return;
        if (arquivo.size > 5 * 1024 * 1024) return toast.warn("A foto deve ter no máximo 5MB.");
        const fd = new FormData();
        fd.append("foto", arquivo);
        try {
            setEnviandoFoto(true);
            const { data } = await api.patch(`/alunos/${id}/foto`, fd, { headers: { "Content-Type": "multipart/form-data" } });
            setFormData((p) => ({ ...p, foto_url: data?.foto_url || p.foto_url }));
            toast.success("Foto atualizada.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Não foi possível atualizar a foto.");
        } finally {
            setEnviandoFoto(false);
        }
    };

    const alternarStatus = async () => {
        const novo = ativo ? "inativo" : "ativo";
        try {
            setAlterandoStatus(true);
            await api.patch(`/alunos/${id}/status`, { status: novo });
            setFormData((p) => ({ ...p, status: novo }));
            toast.success(novo === "inativo" ? "Aluno inativado." : "Aluno reativado.");
            setDialogoStatus(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Não foi possível alterar a situação.");
        } finally {
            setAlterandoStatus(false);
        }
    };

    const lateral = (
        <>
            <h2 className="text-lg font-extrabold text-brown">Situação</h2>
            <div>
                <LinhaInfo rotulo="Matrícula">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${ativo ? "bg-[#E3F4EA] text-[#1F7A52]" : "bg-slate-100 text-slate-600"}`}>
                        {ativo ? "Ativa" : "Inativa"}
                    </span>
                </LinhaInfo>
                <LinhaInfo rotulo="Plano">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 capitalize">{formData.plano === "padrao" ? "Padrão" : formData.plano}</span>
                </LinhaInfo>
                <LinhaInfo rotulo="Mensalidade">{formData.valor_mensalidade ? formatarParaBRL(Number(formData.valor_mensalidade)) : "—"}</LinhaInfo>
            </div>
            <div className="flex flex-col gap-2.5 pt-2">
                <Button type="submit" size="lg" disabled={isSaving} className="w-full">
                    {isSaving ? <><Loader2 className="w-5 h-5 animate-spin" /> Salvando...</> : <><Check className="w-5 h-5" /> Salvar alterações</>}
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={() => navigate(`/app/alunos/${id}`)}>Cancelar</Button>
            </div>
            <div className="border-t border-slate-200 pt-4">
                <p className="text-[13px] text-slate-500 mb-2">{ativo ? "Encerrar matrícula" : "Voltar a cobrar e listar o aluno"}</p>
                <Button type="button" variant={ativo ? "danger" : "success"} className="w-full" onClick={() => setDialogoStatus(true)}>
                    {ativo ? <><UserX className="w-5 h-5" /> Desativar aluno</> : <><RotateCcw className="w-5 h-5" /> Reativar aluno</>}
                </Button>
            </div>
        </>
    );

    return (
        <Container>
            <header className="mb-6">
                <Breadcrumb itens={[{ rotulo: "Alunos", to: "/app/alunos" }, { rotulo: formData.nome || "Aluno", to: `/app/alunos/${id}` }, { rotulo: "Editar" }]} />
                <Title level={1} className="!mb-1">Editar aluno</Title>
                <p className="text-slate-500">{formData.nome} · alterações valem a partir de agora.</p>
            </header>

            <LayoutForm onSubmit={handleSubmit} lateral={lateral}>
                <Secao titulo="Dados pessoais" subtitulo="Série, turno e horário definem a turma.">
                    <Linha>
                        <Campo rotulo="Nome completo *">
                            <input name="nome" value={formData.nome} onChange={handleChange} className={inputCls} required />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Data de nascimento">
                            <input type="date" name="data_nascimento" value={formData.data_nascimento} onChange={handleChange} className={inputCls} />
                        </Campo>
                        <Campo rotulo="Data de matrícula">
                            <input type="date" name="data_matricula" value={formData.data_matricula} onChange={handleChange} className={inputCls} />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Série *">
                            <select name="serie" value={formData.serie} onChange={handleChange} className={inputCls} required>
                                <option value="">Selecione a série</option>
                                <optgroup label="Educação Infantil">
                                    <option value="Infantil III">Infantil III</option>
                                    <option value="Infantil IV">Infantil IV</option>
                                    <option value="Infantil V">Infantil V</option>
                                </optgroup>
                                <optgroup label="Ensino Fundamental I">
                                    {["1º", "2º", "3º", "4º", "5º"].map((n) => <option key={n} value={`${n} ano`}>{n} ano</option>)}
                                </optgroup>
                                <optgroup label="Ensino Fundamental II">
                                    {["6º", "7º", "8º", "9º"].map((n) => <option key={n} value={`${n} ano`}>{n} ano</option>)}
                                </optgroup>
                            </select>
                        </Campo>
                        <Campo rotulo="Turno *">
                            <select name="turno" value={formData.turno} onChange={handleChange} className={inputCls} required>
                                <option value="">Selecione o turno</option>
                                <option value="Manhã">Manhã</option>
                                <option value="Tarde">Tarde</option>
                            </select>
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Faixa horária (2h)">
                            <select name="horario_atendimento" value={formData.horario_atendimento} onChange={handleChange} className={inputCls} disabled={!formData.turno}>
                                <option value="">Selecione o horário</option>
                                {formData.turno === "Manhã" && (
                                    <>
                                        <option value="08:00 - 10:00">08:00 às 10:00</option>
                                        <option value="09:00 - 11:00">09:00 às 11:00</option>
                                    </>
                                )}
                                {formData.turno === "Tarde" && (
                                    <>
                                        <option value="13:00 - 15:00">13:00 às 15:00</option>
                                        <option value="14:00 - 16:00">14:00 às 16:00</option>
                                        <option value="15:00 - 17:00">15:00 às 17:00</option>
                                        <option value="16:00 - 18:00">16:00 às 18:00</option>
                                    </>
                                )}
                            </select>
                        </Campo>
                        <Campo rotulo="Professor / tutor" dica="Definido em Professores.">
                            <input value={profAtual ? profAtual.nome : "Aguardando alocação"} disabled className={inputCls} readOnly />
                        </Campo>
                    </Linha>
                </Secao>

                <Secao titulo="Responsável" subtitulo="A senha inicial do portal usa a data de nascimento do aluno.">
                    <Linha>
                        <Campo rotulo="Nome do responsável *">
                            <input name="responsavel" value={formData.responsavel} onChange={handleChange} className={inputCls} required />
                        </Campo>
                        <Campo rotulo="WhatsApp / telefone">
                            <input name="telefone" value={formData.telefone} onChange={handleChange} className={inputCls} maxLength={15} />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo={`E-mail de acesso${formData.plano === "premium" ? " *" : ""}`}>
                            <input type="email" name="email_responsavel" value={formData.email_responsavel} onChange={handleChange} className={inputCls} required={formData.plano === "premium"} />
                        </Campo>
                    </Linha>
                </Secao>

                <Secao titulo="Plano e mensalidade" subtitulo="Valor e dia usados nas cobranças mensais.">
                    <Linha>
                        <Campo rotulo="Mensalidade (R$) *">
                            <input type="number" name="valor_mensalidade" value={formData.valor_mensalidade} onChange={handleChange} className={inputCls} step="0.01" required />
                        </Campo>
                        <Campo rotulo="Data de vencimento" dica="O dia escolhido vale para os vencimentos mensais.">
                            <input type="date" name="dia_vencimento" value={formData.dia_vencimento} onChange={handleChange} className={inputCls} />
                        </Campo>
                    </Linha>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            { v: "basico", t: "Plano Básico", d: "Sem acesso ao aplicativo." },
                            { v: "premium", t: "Premium", d: "Acesso ao app + diário.", crown: true },
                        ].map((p) => (
                            <label key={p.v} className={`cursor-pointer border-2 rounded-xl p-4 flex items-start gap-3 transition ${formData.plano === p.v ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300"}`}>
                                <input type="radio" name="plano" value={p.v} checked={formData.plano === p.v} onChange={handleChange} className="mt-1 accent-blue-600" />
                                <span>
                                    <span className="font-bold text-slate-800 flex items-center gap-2">{p.t}{p.crown && <Crown className="w-4 h-4 text-amber-500 fill-current" />}</span>
                                    <span className="text-sm text-slate-500 block mt-0.5">{p.d}</span>
                                </span>
                            </label>
                        ))}
                    </div>
                </Secao>

                <Secao titulo="Observações" subtitulo="Alergias, restrições, dificuldades de aprendizagem ou notas gerais.">
                    <textarea name="observacao" value={formData.observacao} onChange={handleChange} rows={3} className={`${inputCls} py-3 min-h-[96px] resize-y`} placeholder="Escreva aqui..." />
                </Secao>

                <Secao titulo="Foto de perfil" subtitulo="Usada apenas para identificar o aluno dentro do sistema.">
                    <div className="flex flex-wrap items-center gap-4 border-2 border-dashed border-slate-300 rounded-xl p-4 bg-slate-50">
                        {formData.foto_url ? (
                            <img src={formData.foto_url} alt={formData.nome} className="w-16 h-16 rounded-full object-cover" />
                        ) : (
                            <span className="w-16 h-16 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-2xl font-extrabold">
                                {(formData.nome || "?").charAt(0).toUpperCase()}
                            </span>
                        )}
                        <div className="flex-1 min-w-[200px]">
                            <b className="block text-[15px] text-slate-800">{formData.foto_url ? "Foto cadastrada" : "Sem foto cadastrada"}</b>
                            <span className="text-sm text-slate-500">JPG, PNG ou WEBP até 5 MB.</span>
                        </div>
                        <input ref={inputFoto} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={enviarFoto} />
                        <Button type="button" variant="outline" disabled={enviandoFoto} onClick={() => inputFoto.current?.click()}>
                            {enviandoFoto ? <Loader2 className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />} {formData.foto_url ? "Trocar foto" : "Enviar foto"}
                        </Button>
                    </div>
                </Secao>
            </LayoutForm>

            <ConfirmDialog
                aberto={dialogoStatus}
                titulo={ativo ? `Desativar ${formData.nome}?` : `Reativar ${formData.nome}?`}
                descricao={ativo ? "O aluno sai da lista de ativos e deixa de ser cobrado. Mensalidades, pareceres e demais dados continuam guardados." : "O aluno volta para a lista de ativos e para a cobrança das mensalidades."}
                textoConfirmar={ativo ? "Desativar aluno" : "Reativar aluno"}
                perigo={ativo}
                carregando={alterandoStatus}
                onConfirmar={alternarStatus}
                onCancelar={() => setDialogoStatus(false)}
            />
        </Container>
    );
}
