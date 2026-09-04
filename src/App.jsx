import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./services/api";
import { useAuth } from "./context/AuthContext";
import {
  Users,
  GraduationCap,
  Wallet,
  Bell,
  TrendingUp,
  CalendarDays,
  Search,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { Container } from "./components/Container";
import NavCard from "./components/NavCard";
import QuickStat from "./components/QuickStat";
import Footer from "./components/Footer";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

dayjs.locale("pt-br");

export default function App() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [resumo, setResumo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const hora = new Date().getHours();
  const saudacao =
    hora < 12 ? "Bom dia" : hora < 18 ? "Boa tarde" : "Boa noite";
  const dataHoje = dayjs().format("dddd, D [de] MMMM");
  const primeiroNome = user?.nome ? user.nome.split(" ")[0] : "Equipe";

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      try {
        const { data } = await api.get("/dashboard");
        if (isMounted) setResumo(data);
      } catch (error) {
        console.error("Erro ao carregar resumo", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/app/alunos?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <Container className="bg-slate-50/50 min-h-screen pb-10 px-4 sm:px-6 lg:px-8 pt-6">
      {/* --- CABEÇALHO COM SAUDAÇÃO DINÂMICA --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
        <div className="flex-1">
          <p className="text-blue-600 font-semibold text-xs sm:text-sm uppercase tracking-wide mb-1 capitalize">
            {dataHoje}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 tracking-tight">
            {saudacao}, <span className="text-pink-700">{primeiroNome}</span>.
          </h1>
          <p className="text-slate-500 mt-2 text-sm sm:text-base lg:text-lg max-w-md">
            Gestão simplificada e eficiente do Espaço.
          </p>
        </div>

        {/* --- ESTATÍSTICAS RÁPIDAS --- */}
        <div className="flex flex-wrap gap-3 sm:gap-4 w-full md:w-auto">
          {loading ? (
            <div className="flex items-center gap-2 text-slate-400 text-sm py-2 px-4 bg-white rounded-xl shadow-sm border border-slate-100">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span>Carregando dados...</span>
            </div>
          ) : resumo ? (
            <>
              <QuickStat
                label="Alunos Ativos"
                value={resumo.alunos_ativos ?? 0}
                icon={Users}
              />
              <QuickStat
                label="Aniversariantes"
                value={resumo.aniversariantes?.length ?? 0}
                icon={CalendarDays}
              />
            </>
          ) : null}
        </div>
      </div>

      {/* --- BARRA DE PESQUISA --- *
      <form
        onSubmit={handleSearchSubmit}
        className="relative w-full lg:max-w-2xl mb-8 sm:mb-12 group"
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-14 py-3 sm:py-4 bg-white border border-slate-200 rounded-xl sm:rounded-2xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-400 shadow-sm transition-all text-sm sm:text-base"
          placeholder="Busque por alunos ou turmas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm.trim() && (
          <button
            type="submit"
            className="absolute inset-y-1.5 right-1.5 sm:inset-y-2 sm:right-2 bg-blue-600 text-white p-2 rounded-lg sm:rounded-xl hover:bg-blue-700 transition animate-fade-in flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-400"
            title="Buscar"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}
      </form>
      /}

      {/* --- GRID DE MÓDULOS --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-12">
        <NavCard
          title="Alunos"
          description="Matrículas e histórico."
          icon={GraduationCap}
          colorClass="text-blue-600"
          onClick={() => navigate("/app/alunos")}
        />

        <NavCard
          title="Professores"
          description="Gestão docente."
          icon={Users}
          colorClass="text-orange-500"
          onClick={() => navigate("/app/professores")}
        />

        <NavCard
          title="Financeiro"
          description="Controle de caixa."
          icon={Wallet}
          colorClass="text-green-600"
          onClick={() => navigate("/app/lancamentos")}
        />

        <NavCard
          title="Dashboard"
          description="Relatórios gerenciais."
          icon={TrendingUp}
          colorClass="text-purple-600"
          onClick={() => navigate("/app/dashboard")}
        />

        <NavCard
          title="Notificações"
          description="Central de avisos."
          icon={Bell}
          colorClass="text-red-500"
          onClick={() => navigate("/app/notificacoes")}
        />

        {/* Atalho de Ação Rápida */}
        <button
          onClick={() => navigate("/app/lancamentos/receitas")}
          className="group relative overflow-hidden flex flex-col items-center justify-center p-6 bg-slate-900 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center h-full sm:col-span-2 lg:col-span-1 focus:outline-none focus:ring-2 focus:ring-slate-900"
        >
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
          <div className="relative z-10 p-3 bg-white/10 rounded-full mb-3 group-hover:bg-white/20 transition">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <h3 className="relative z-10 text-lg font-bold text-white mb-1">
            Lançar Mensalidade
          </h3>
          <p className="relative z-10 text-xs text-slate-300">Atalho rápido</p>
        </button>
      </div>

      <Footer />
    </Container>
  );
}
