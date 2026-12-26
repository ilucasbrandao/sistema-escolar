import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Wallet,
  Bell,
  LogOut,
  Home,
  X,
  BookOpen,
  FileSpreadsheet,
  KeyRound,
  ClipboardCheck,
  CalendarCheck,
} from "lucide-react";
import logo from "../assets/favicon.png";
import { useNotifications } from "../context/NotificationContext";
import { ConfirmDialog } from "./ConfirmDialog";

export function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { count } = useNotifications();
  const [confirmarSaida, setConfirmarSaida] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "admin";

  const menus = isAdmin
    ? [
        { label: "Início", path: "/app", icon: Home },
        { label: "Alunos", path: "/app/alunos", icon: GraduationCap },
        { label: "Professores", path: "/app/professores", icon: Users },
        { label: "Financeiro", path: "/app/lancamentos", icon: Wallet },
        { label: "Dashboard", path: "/app/dashboard", icon: LayoutDashboard },
        { label: "Pendências", path: "/app/notificacoes", icon: Bell },
        { label: "Diário", path: "/app/diario-classe", icon: BookOpen },
        { label: "Presença", path: "/app/presenca", icon: ClipboardCheck },
        { label: "Frequência", path: "/app/frequencia", icon: CalendarCheck },
        { label: "Relatórios", path: "/app/relatorios", icon: FileSpreadsheet },
        { label: "Acessos", path: "/app/acessos", icon: KeyRound },
      ]
    : [
        { label: "Meus alunos", path: "/app/meus-alunos", icon: GraduationCap },
        { label: "Presença", path: "/app/presenca", icon: ClipboardCheck },
      ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const nomeCargo =
    user.role === "admin"
      ? "Administradora"
      : user.role === "professor"
        ? "Professor(a)"
        : user.role || "";

  const iniciais = (user.nome || "?")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        aria-label="Menu principal"
        className={`bg-sidebar flex flex-col h-screen transition-transform duration-300 fixed left-0 top-0 z-50 w-64 px-4 py-6 gap-6 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Marca */}
        <div className="flex items-center justify-between px-1.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={logo}
                alt=""
                className="w-full h-full object-contain p-0.5"
              />
            </div>
            <div className="leading-[18px] min-w-0">
              <p className="text-[15px] font-extrabold text-[#F3EBDD] truncate">
                Ao Pé da Letra
              </p>
              <p className="text-xs font-semibold text-[#D9CBB5]">
                Espaço de reforço
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Fechar menu"
            className="md:hidden flex h-10 w-10 items-center justify-center text-[#D9CBB5] hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navegação */}
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto">
          {menus.map((item) => {
            const isActive =
              item.path === "/app"
                ? location.pathname === "/app"
                : location.pathname.startsWith(item.path);
            const showBadge = item.path === "/app/notificacoes" && count > 0;

            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                aria-current={isActive ? "page" : undefined}
                className={`w-full flex items-center gap-3 px-3.5 min-h-11 rounded-[10px] text-[15px] transition-colors ${
                  isActive
                    ? "bg-blue-500 text-white font-bold"
                    : "text-[#E6D9C3] font-semibold hover:bg-white/10"
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {showBadge && (
                  <span className="bg-[#F3C98B] text-sidebar text-xs font-extrabold px-2 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Usuário e sair */}
        <div className="border-t border-[#F3EBDD]/20 pt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-extrabold text-sm shrink-0">
            {iniciais}
          </div>
          <div className="min-w-0 flex-1 leading-[18px]">
            <p className="text-sm font-bold text-[#F3EBDD] truncate">
              {user.nome || "Visitante"}
            </p>
            <p className="text-xs text-[#D9CBB5]">{nomeCargo}</p>
          </div>
          <button
            onClick={() => setConfirmarSaida(true)}
            aria-label="Sair"
            title="Sair"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#D9CBB5] hover:bg-white/10 hover:text-white"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </aside>

      <ConfirmDialog
        aberto={confirmarSaida}
        titulo="Deseja sair do sistema?"
        textoConfirmar="Sair"
        onConfirmar={handleLogout}
        onCancelar={() => setConfirmarSaida(false)}
      />
    </>
  );
}
