import { useState, useEffect, useMemo } from "react";
import api from "../../services/api.js";
import { useAuth } from "../../context/AuthContext";
import { Container } from "../../components/Container";
import { User, Users } from "lucide-react";

import { AlunoHeader } from "../../components/Alunos/AlunoHeader";
import { AlunoSearchBar } from "../../components/Alunos/AlunoSearchBar";
import { AlunoListItem } from "../../components/Alunos/AlunoListItem";
import Footer from "../../components/Footer.jsx";

import dayjs from "dayjs";
import "dayjs/locale/pt-br";

dayjs.locale("pt-br");

export function MeusAlunosProfessor() {
  const { user } = useAuth();
  const getNomeProfessor = () => {
    if (user?.nome) return user.nome;
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      return storedUser?.nome || "";
    } catch {
      return "";
    }
  };

  const [alunos, setAlunos] = useState([]);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);

  const nomeCompleto = getNomeProfessor();
  const primeiroNome = nomeCompleto
    ? nomeCompleto.split(" ")[0]
    : "Professor(a)";

  // Horário e Saudação
  const hora = new Date().getHours();
  const saudacao =
    hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
  const dataHoje = dayjs().format("dddd, D [de] MMMM");

  useEffect(() => {
    async function carregarMeusAlunos() {
      try {
        setLoading(true);
        const response = await api.get("/professores/meus-alunos");
        setAlunos(response.data || []);
      } catch (error) {
        console.error("❌ Erro ao carregar alunos do professor:", error);
      } finally {
        setLoading(false);
      }
    }

    carregarMeusAlunos();
  }, []);

  // Filtragem e Ordenação Alfabética por Nome
  const alunosFiltradosEOrdenados = useMemo(() => {
    return alunos
      .filter((aluno) =>
        aluno?.nome?.toLowerCase().includes(busca.toLowerCase().trim()),
      )
      .sort((a, b) => (a.nome || "").localeCompare(b.nome || ""));
  }, [alunos, busca]);

  return (
    <Container variant="clean" className="py-6 sm:py-8">
      {/* --- CABEÇALHO COM SAUDAÇÃO --- */}
      <div className="mb-8">
        <p className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wide mb-1 capitalize">
          {dataHoje}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          {saudacao}, <span className="text-pink-700">{primeiroNome}</span>!
        </h1>
      </div>

      {/* Topo e Busca */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <AlunoHeader />
        <AlunoSearchBar busca={busca} setBusca={setBusca} />
      </div>

      {/* Contador de Alunos */}
      <div className="flex items-center justify-between px-1 mb-3 text-xs text-slate-500">
        <span className="flex items-center gap-1.5 font-medium">
          <Users className="w-3.5 h-3.5 text-slate-400" />
          Exibindo {alunosFiltradosEOrdenados.length} aluno
          {alunosFiltradosEOrdenados.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Tabela de Alunos */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <ul className="divide-y divide-slate-100">
          {/* Cabeçalho da Tabela */}
          <li className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-slate-50/80 font-bold text-[11px] text-slate-400 uppercase tracking-wider">
            <span className="col-span-5">Nome do Aluno</span>
            <span className="col-span-3">Série / Ano</span>
            <span className="col-span-2">Turno</span>
            <span className="col-span-2 text-center">Ações Rápidas</span>
          </li>

          {/* Estados da Tela */}
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-sm text-slate-400 font-medium">
                Carregando seus alunos vinculados...
              </p>
            </div>
          ) : alunosFiltradosEOrdenados.length === 0 ? (
            <div className="p-12 text-center">
              <User className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-600 font-bold text-sm">
                Nenhum aluno encontrado
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                {busca
                  ? "Nenhum aluno corresponde ao filtro pesquisado."
                  : "Você ainda não possui alunos vinculados sob sua responsabilidade pedagógica."}
              </p>
            </div>
          ) : (
            alunosFiltradosEOrdenados.map((aluno) => (
              <AlunoListItem key={aluno.id} aluno={aluno} />
            ))
          )}
        </ul>
      </div>
      <Footer />
    </Container>
  );
}
