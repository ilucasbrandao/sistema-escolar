import { Menu, Bell } from "lucide-react";
import { useNotifications } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function MobileHeader({ onOpenMenu }) {
  const { count } = useNotifications();
  const auth = useAuth();
  const navigate = useNavigate();
  const isAdmin = auth?.user?.role === "admin";

  return (
    <div className="md:hidden bg-white border-b border-slate-200 h-16 flex items-center justify-between px-2 sticky top-0 z-30">
      <button
        onClick={onOpenMenu}
        aria-label="Abrir menu"
        className="flex h-11 w-11 items-center justify-center text-brown"
      >
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex items-center gap-2">
        <span className="font-extrabold text-brown text-[15px]">
          Espaço ao Pé da Letra
        </span>
      </div>

      {isAdmin ? (
        <button
          onClick={() => navigate("/app/notificacoes")}
          aria-label="Pendências"
          className="flex h-11 w-11 items-center justify-center text-brown relative"
        >
          <Bell className="w-6 h-6" />
          {count > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          )}
        </button>
      ) : (
        <div className="w-11" />
      )}
    </div>
  );
}
