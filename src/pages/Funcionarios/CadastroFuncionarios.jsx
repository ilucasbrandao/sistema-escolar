import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { Check, Loader2 } from "lucide-react";
import { Breadcrumb, Secao, Linha, Campo, LayoutForm, LinhaInfo, inputCls } from "../../components/PaginaForm";
import { formatarParaBRL } from "../../utils/format";
import api from "../../services/api";
import { toast } from "react-toastify";

// Função para aplicar máscara de telefone
const maskPhone = (value) => {
    if (!value) return "";
    return value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1");
};

export default function CadastroProfessor() {
    const navigate = useNavigate();
    const hoje = new Date().toISOString().split("T")[0];
    const [isLoading, setIsLoading] = useState(false);
    const [alunosDisponiveis, setAlunosDisponiveis] = useState([]);

    const [formData, setFormData] = useState({
        nome: "",
        email: "", // <-- Adicionado para integração com login/users
        data_nascimento: "",
        telefone: "",
        endereco: "",
        data_contratacao: hoje,
        nivel_ensino: "",
        turno: "Tarde",
        salario: "",
        status: "ativo",
        alunos_ids: [],
    });

    // Busca lista de alunos para vinculo opcional inicial
    useEffect(() => {
        async function carregarAlunos() {
            try {
                const { data } = await api.get("/alunos");
                setAlunosDisponiveis(data || []);
            } catch (err) {
                console.error("Erro ao carregar lista de alunos:", err);
            }
        }
        carregarAlunos();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value;

        if (name === "telefone") {
            newValue = maskPhone(value);
        }

        setFormData((prev) => ({ ...prev, [name]: newValue }));
    };

    // Manipulador para seleção de múltiplos alunos
    const handleAlunoToggle = (alunoId) => {
        setFormData((prev) => {
            const jaSelecionado = prev.alunos_ids.includes(alunoId);
            return {
                ...prev,
                alunos_ids: jaSelecionado
                    ? prev.alunos_ids.filter((id) => id !== alunoId)
                    : [...prev.alunos_ids, alunoId],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validações no Frontend
        if (!formData.nome.trim()) return toast.warn("Nome completo é obrigatório");
        if (!formData.email.trim()) return toast.warn("E-mail é obrigatório para gerar o login");
        if (!formData.data_nascimento) return toast.warn("Data de nascimento é obrigatória");
        if (!formData.salario) return toast.warn("Informe o salário base");
        if (!formData.turno) return toast.warn("Selecione o turno de atendimento");

        setIsLoading(true);

        try {
            const payload = {
                ...formData,
                email: formData.email.trim().toLowerCase(),
                salario: parseFloat(formData.salario),
            };

            const response = await api.post("/professores", payload);

            toast.success(
                <div>
                    <p className="font-bold">Professor(a) cadastrado(a)!</p>
                    {response.data?.acesso?.senhaInicial && (
                        <p className="text-xs mt-1">
                            Senha temporária de acesso: <strong>{response.data.acesso.senhaInicial}</strong>
                        </p>
                    )}
                </div>,
                { autoClose: 6000 }
            );

            navigate("/app/professores");
        } catch (error) {
            console.error("❌ Erro ao cadastrar professor:", error);
            const mensagemErro =
                error.response?.data?.error ||
                error.response?.data?.message ||
                "Erro ao cadastrar professor(a). Verifique os dados informados.";

            toast.error(mensagemErro);
        } finally {
            setIsLoading(false);
        }
    };

    const dataBR = (iso) => (iso ? iso.split("-").reverse().join("/") : "—");
    const senhaInicial = formData.data_nascimento ? formData.data_nascimento.replaceAll("-", "") : "AAAAMMDD";
    const primeiroNome = formData.nome.trim() || "Novo professor";
    const subResumo = [formData.nivel_ensino, formData.turno].filter(Boolean).join(" · ");

    const lateral = (
        <>
            <h2 className="text-lg font-extrabold text-brown">Resumo</h2>
            <div className="flex items-center gap-3">
                <span className="w-14 h-14 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-xl font-extrabold shrink-0">
                    {primeiroNome.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                    <b className="block text-[17px] text-slate-800 truncate">{primeiroNome}</b>
                    <span className="text-sm text-slate-500">{subResumo || "—"}</span>
                </div>
            </div>
            <div>
                <LinhaInfo rotulo="Salário">{formData.salario ? formatarParaBRL(parseFloat(formData.salario)) : "—"}</LinhaInfo>
                <LinhaInfo rotulo="Contratação">{dataBR(formData.data_contratacao)}</LinhaInfo>
                <LinhaInfo rotulo="Situação">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${formData.status === "ativo" ? "bg-[#E3F4EA] text-[#1F7A52]" : "bg-slate-100 text-slate-600"}`}>
                        {formData.status === "ativo" ? "Ativo" : "Inativo"}
                    </span>
                </LinhaInfo>
            </div>
            <div className="flex flex-col gap-2.5 pt-2">
                <Button type="submit" size="lg" disabled={isLoading} className="w-full">
                    {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Cadastrando...</> : <><Check className="w-5 h-5" /> Finalizar cadastro</>}
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={() => navigate("/app/professores")}>
                    Cancelar
                </Button>
            </div>
        </>
    );

    return (
        <Container>
            <header className="mb-6">
                <Breadcrumb itens={[{ rotulo: "Professores", to: "/app/professores" }, { rotulo: "Novo" }]} />
                <Title level={1} className="!mb-1">Novo professor</Title>
                <p className="text-slate-500">Preencha os dados da equipe. Campos com * são obrigatórios.</p>
            </header>

            <LayoutForm onSubmit={handleSubmit} lateral={lateral}>
                <Secao titulo="Dados pessoais" subtitulo="Informações para contato e identificação.">
                    <Linha>
                        <Campo rotulo="Nome completo *">
                            <input name="nome" value={formData.nome} onChange={handleChange} className={inputCls} placeholder="Ex: Maria Oliveira" required />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Data de nascimento *">
                            <input type="date" name="data_nascimento" value={formData.data_nascimento} onChange={handleChange} max={hoje} className={inputCls} required />
                        </Campo>
                        <Campo rotulo="Telefone / WhatsApp">
                            <input name="telefone" value={formData.telefone} onChange={handleChange} className={inputCls} placeholder="(00) 00000-0000" maxLength={15} />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Endereço completo">
                            <input name="endereco" value={formData.endereco} onChange={handleChange} className={inputCls} placeholder="Rua, número, bairro, cidade" />
                        </Campo>
                    </Linha>
                </Secao>

                <Secao titulo="Acesso ao sistema" subtitulo="O professor entra com este e-mail. A senha inicial é a data de nascimento (AAAAMMDD).">
                    <Linha>
                        <Campo rotulo="E-mail de acesso (login) *" dica="Use um e-mail que só essa pessoa acessa.">
                            <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls} placeholder="professor@email.com" required />
                        </Campo>
                    </Linha>
                    <div className="bg-blue-50 rounded-xl px-4 py-3.5 text-sm leading-relaxed text-blue-700">
                        Senha inicial: <b>{senhaInicial}</b>. Depois do cadastro, a administradora pode gerar outra em <b>Acessos</b>.
                    </div>
                </Secao>

                <Secao titulo="Contrato e turno" subtitulo="Dados usados na folha e na distribuição dos alunos.">
                    <Linha>
                        <Campo rotulo="Data de contratação *">
                            <input type="date" name="data_contratacao" value={formData.data_contratacao} onChange={handleChange} className={inputCls} required />
                        </Campo>
                        <Campo rotulo="Nível de ensino">
                            <select name="nivel_ensino" value={formData.nivel_ensino} onChange={handleChange} className={inputCls}>
                                <option value="">Selecione...</option>
                                <option value="Educação Infantil">Educação Infantil</option>
                                <option value="Ensino Fundamental I">Ensino Fundamental I</option>
                                <option value="Ensino Fundamental II">Ensino Fundamental II</option>
                                <option value="Acompanhamento Geral">Acompanhamento Geral</option>
                            </select>
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Turno principal *">
                            <select name="turno" value={formData.turno} onChange={handleChange} className={inputCls} required>
                                <option value="Manhã">Manhã</option>
                                <option value="Tarde">Tarde</option>
                                <option value="Noite">Noite</option>
                                <option value="Integral">Integral</option>
                            </select>
                        </Campo>
                        <Campo rotulo="Salário base (R$) *">
                            <input type="number" name="salario" value={formData.salario} onChange={handleChange} className={inputCls} placeholder="0,00" step="0.01" required />
                        </Campo>
                    </Linha>
                    <Linha>
                        <Campo rotulo="Situação do contrato">
                            <select name="status" value={formData.status} onChange={handleChange} className={inputCls}>
                                <option value="ativo">Ativo</option>
                                <option value="inativo">Inativo (desligado)</option>
                            </select>
                        </Campo>
                    </Linha>
                </Secao>

                {alunosDisponiveis.length > 0 && (
                    <Secao titulo="Alunos acompanhados (opcional)" subtitulo="Selecione os alunos que este professor vai acompanhar.">
                        <div className="max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {alunosDisponiveis.map((aluno) => {
                                const checked = formData.alunos_ids.includes(aluno.id);
                                return (
                                    <label
                                        key={aluno.id}
                                        className={`flex items-center gap-2.5 min-h-11 px-3 rounded-[10px] border text-sm font-semibold cursor-pointer transition ${checked ? "bg-blue-50 border-blue-500 text-blue-700" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"}`}
                                    >
                                        <input type="checkbox" checked={checked} onChange={() => handleAlunoToggle(aluno.id)} className="rounded text-blue-600 focus:ring-blue-500" />
                                        <span className="truncate">{aluno.nome}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </Secao>
                )}
            </LayoutForm>
        </Container>
    );
}
