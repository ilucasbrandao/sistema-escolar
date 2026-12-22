import { FileSpreadsheet, Users, AlertTriangle, Wallet, GraduationCap } from "lucide-react";
import { Container, Title } from "../../components/Container";
import { Button } from "../../components/Button";
import { useRelatorios } from "../../hooks/useRelatorio.js";

const CARD =
    "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

function Cartao({ icone: Icone, titulo, texto, acao, onClick, emBreve }) {
    return (
        <div className={`${CARD} p-5 sm:p-6 flex flex-col gap-4 ${emBreve ? "opacity-70" : ""}`}>
            <span className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Icone className="w-6 h-6" />
            </span>
            <div className="flex-1">
                <h2 className="text-[17px] font-extrabold text-brown">{titulo}</h2>
                <p className="text-sm leading-relaxed text-slate-500 mt-1">{texto}</p>
            </div>
            {emBreve ? (
                <span className="inline-flex w-fit items-center rounded-full bg-slate-100 text-slate-600 px-2.5 py-1 text-[13px] font-bold">
                    Em breve
                </span>
            ) : (
                <Button onClick={onClick} className="w-full sm:w-fit">
                    <FileSpreadsheet className="w-5 h-5" /> {acao}
                </Button>
            )}
        </div>
    );
}

export default function Relatorios() {
    const { exportarAlunosAtivos, exportarInadimplencia, exportarReceitasDespesas } = useRelatorios();

    return (
        <Container>
            <header className="mb-6">
                <Title level={1} className="!mb-0">Relatórios</Title>
                <p className="text-sm text-slate-500 mt-1">Exporte os dados da escola para planilha ou impressão.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                <Cartao
                    icone={Users}
                    titulo="Relação de alunos ativos"
                    texto="Série, turno e contato do responsável, em planilha do Excel."
                    acao="Exportar Excel"
                    onClick={exportarAlunosAtivos}
                />
                <Cartao
                    icone={AlertTriangle}
                    titulo="Inadimplência do mês"
                    texto="Quem está em atraso, há quantos dias e quanto deve."
                    acao="Exportar Excel"
                    onClick={exportarInadimplencia}
                />
                <Cartao
                    icone={Wallet}
                    titulo="Receitas e despesas"
                    texto="Extrato por competência, pronto para a contabilidade."
                    acao="Exportar Excel"
                    onClick={exportarReceitasDespesas}
                />
                <Cartao icone={GraduationCap} titulo="Folha dos professores" texto="Salários previstos e pagos no mês." emBreve />
            </div>
        </Container>
    );
}
