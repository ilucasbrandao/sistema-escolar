import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";

// Contextos
import { AuthProvider } from "./context/AuthContext.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx";

// --- Importação da Landing Page Institucional ---
import { HomeInstitucional } from "./pages/Home/index.jsx";

// --- Importações das páginas do sistema ---
import App from "./App.jsx";
import Login from "./pages/Login/Login";

// Alunos
import { Alunos } from "./pages/Alunos/index.jsx";
import CadastroAlunos from "./pages/Alunos/CadastroAlunos.jsx";
import VisualizarDados from "./pages/Alunos/DadoAluno.jsx";
import { EditarAluno } from "./pages/Alunos/EditarAluno.jsx";
import { AnoLetivo } from "./pages/Alunos/AnoLetivo.jsx";

// Funcionários
import { Professores } from "./pages/Funcionarios/index.jsx";
import CadastroProfessor from "./pages/Funcionarios/CadastroFuncionarios.jsx";
import VisualizarDadosFuncionario from "./pages/Funcionarios/DadosFuncionarios.jsx";
import { EditarFuncionario } from "./pages/Funcionarios/EditarFuncionário.jsx";

// Funcionários - Meus Alunos
import { MeusAlunosProfessor } from "./pages/Funcionarios/MeusAlunos.jsx";
import Presenca from "./pages/Presenca/index.jsx";
import Frequencia from "./pages/Presenca/Frequencia.jsx";
import { AvaliacaoProfessor } from "./pages/AvaliacaoProfessor/AvaliacaoProfessor.jsx";

// Gestão
import { Lancamentos } from "./pages/Gestao/index.jsx";
import CadastroReceita from "./pages/Gestao/Receita.jsx";
import VisualizarReceita from "./pages/Gestao/DetalheReceita.jsx";
import CadastroDespesa from "./pages/Gestao/Despesa.jsx";
import DetalheDespesa from "./pages/Gestao/DetalheDespesa.jsx";

// Dashboard & Notificações & Relatórios
import { Dashboard } from "./pages/Dashboard/index.jsx";
import RelatorioMensal from "./pages/Dashboard/RelatorioMensal.jsx";
import { Notificacoes } from "./pages/Notificacao/Notificacoes.jsx";
import Relatorios from "./pages/Relatorios/index.jsx";
import Acessos from "./pages/Acessos/index.jsx";

// Pais & Diário
import MeusFilhos from "./pages/MeusFilhos";
import Diario from "./pages/Diario";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Sidebar } from "./components/Sidebar.jsx";
import { MobileHeader } from "./components/MobileHeader.jsx";
import ListaAlunosDiario from "./pages/Diario/ListaAlunos.jsx";

// =================================================================
// 👮‍♂️ O PORTEIRO (Funções de verificação)
// =================================================================
const getUser = () => JSON.parse(localStorage.getItem("user") || "{}");
const isAuthenticated = () => !!localStorage.getItem("token");

// 🏠 Redirecionador Inteligente da Raiz ("/")
const RootRoute = () => {
  return <HomeInstitucional />;
};

// Redirecionador Inteligente de Entrada do App (/app)
const AppHomeRedirect = () => {
  const user = getUser();
  if (user.role === "professor") {
    return <Navigate to="/app/meus-alunos" replace />;
  }
  return <App />;
};

// 1. LAYOUT ADMIN & PROFESSORES
const AdminLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!isAuthenticated()) return <Navigate to="/login" replace />;

  const user = getUser();
  if (user.role === "responsavel") {
    return <Navigate to="/meus-filhos" replace />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <div className="flex-1 flex flex-col h-screen w-full md:ml-64 transition-all duration-300">
        <MobileHeader onOpenMenu={() => setIsMobileMenuOpen(true)} />
        <main className="flex-1 flex flex-col overflow-x-hidden overflow-y-auto bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// 2. LAYOUT APENAS PAIS
const ParentLayout = () => {
  if (!isAuthenticated()) return <Navigate to="/login" replace />;

  const user = getUser();
  if (user.role !== "responsavel") {
    return <Navigate to="/app" replace />;
  }

  return <Outlet />;
};

// 3. BLOQUEIO EXTRA: Só ADMIN pode acessar
const OnlyAdmin = ({ children }) => {
  const user = getUser();
  if (user.role !== "admin") {
    return <Navigate to="/app" replace />;
  }
  return children;
};

// =================================================================
// 🛣️ ROTAS
// =================================================================
const router = createBrowserRouter([
  // --- SITE INSTITUCIONAL / REDIRECIONADOR INTELIGENTE DA RAIZ ---
  { path: "/", element: <RootRoute /> },

  // --- TELA DE LOGIN UNIFICADA ---
  { path: "/login", element: <Login /> },

  // --- ÁREA DE STAFF (Admin + Professores) ---
  {
    path: "/app",
    element: <AdminLayout />,
    children: [
      { path: "", element: <AppHomeRedirect /> },
      { path: "notificacoes", element: <Notificacoes /> },

      // Rota Exclusiva de Acompanhamento do Professor
      { path: "meus-alunos", element: <MeusAlunosProfessor /> },
      { path: "avaliacao/:alunoId", element: <AvaliacaoProfessor /> },

      { path: "presenca", element: <Presenca /> },
      {
        path: "frequencia",
        element: (
          <OnlyAdmin>
            <Frequencia />
          </OnlyAdmin>
        ),
      },

      { path: "diario-classe", element: <ListaAlunosDiario /> },
      { path: "diario/:id", element: <Diario /> },

      // Módulo Alunos
      {
        path: "alunos",
        children: [
          { path: "", element: <Alunos /> },
          {
            path: "ano-letivo",
            element: (
              <OnlyAdmin>
                <AnoLetivo />
              </OnlyAdmin>
            ),
          },
          { path: ":id", element: <VisualizarDados /> },
          {
            path: "cadastrar",
            element: (
              <OnlyAdmin>
                <CadastroAlunos />
              </OnlyAdmin>
            ),
          },
          {
            path: "editar/:id",
            element: (
              <OnlyAdmin>
                <EditarAluno />
              </OnlyAdmin>
            ),
          },
        ],
      },

      // Áreas Exclusivas de Admin
      {
        path: "dashboard",
        element: (
          <OnlyAdmin>
            <Dashboard />
          </OnlyAdmin>
        ),
      },
      {
        path: "relatorio",
        element: (
          <OnlyAdmin>
            <RelatorioMensal />
          </OnlyAdmin>
        ),
      },
      {
        path: "acessos",
        element: (
          <OnlyAdmin>
            <Acessos />
          </OnlyAdmin>
        ),
      },
      {
        path: "relatorios",
        element: (
          <OnlyAdmin>
            <Relatorios />
          </OnlyAdmin>
        ),
      },

      {
        path: "professores",
        element: (
          <OnlyAdmin>
            <Outlet />
          </OnlyAdmin>
        ),
        children: [
          { path: "", element: <Professores /> },
          { path: "cadastrar", element: <CadastroProfessor /> },
          { path: ":id", element: <VisualizarDadosFuncionario /> },
          { path: "editar/:id", element: <EditarFuncionario /> },
          {
            path: ":professorId/despesas/:despesaId",
            element: <DetalheDespesa />,
          },
        ],
      },
      {
        path: "lancamentos",
        element: (
          <OnlyAdmin>
            <Outlet />
          </OnlyAdmin>
        ),
        children: [
          { path: "", element: <Lancamentos /> },
          { path: "receitas", element: <CadastroReceita /> },
          { path: "despesas", element: <CadastroDespesa /> },
          { path: "receitas/:receitaId", element: <VisualizarReceita /> },
          { path: "despesas/:despesaId", element: <DetalheDespesa /> },
        ],
      },
    ],
  },

  // --- ÁREA DOS PAIS ---
  {
    element: <ParentLayout />,
    children: [
      { path: "/meus-filhos", element: <MeusFilhos /> },
      { path: "/meus-filhos/diario/:id", element: <Diario /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <NotificationProvider>
        <RouterProvider router={router} />
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </NotificationProvider>
    </AuthProvider>
  </StrictMode>,
);
