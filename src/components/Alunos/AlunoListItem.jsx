import { useNavigate } from "react-router-dom";
import {
  User,
  GraduationCap,
  Calendar,
  BookOpen,
  ClipboardCheck,
} from "lucide-react";
import { Button } from "../Button";

export function AlunoListItem({ aluno }) {
  const navigate = useNavigate();

  return (
    <li className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 md:px-6 py-4 text-sm items-center hover:bg-slate-50/80 transition">
      {/* Nome e Avatar */}
      <div className="col-span-1 md:col-span-5 flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-sm border border-blue-100">
          {aluno.nome ? (
            aluno.nome.charAt(0).toUpperCase()
          ) : (
            <User className="w-4 h-4" />
          )}
        </div>
        <span className="font-bold text-slate-800 text-sm truncate">
          {aluno.nome}
        </span>
      </div>

      {/* Série */}
      <div className="col-span-1 md:col-span-3 text-xs text-slate-600 flex items-center gap-1.5 font-medium">
        <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
        <span>{aluno.serie || "Não informada"}</span>
      </div>

      {/* Turno */}
      <div className="col-span-1 md:col-span-2 text-xs text-slate-600 flex items-center gap-1.5 font-medium capitalize">
        <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
        <span>{aluno.turno || "Não informado"}</span>
      </div>

      {/* Ações */}
      <div className="col-span-1 md:col-span-2 flex items-center justify-start md:justify-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate(`/app/avaliacao/${aluno.id}`)}
          className="flex-1 md:flex-initial justify-center text-xs py-1.5 px-3"
        >
          <ClipboardCheck className="w-3.5 h-3.5 text-blue-200" />
          <span>Avaliar</span>
        </Button>
      </div>
    </li>
  );
}

// A linha individual com as informações do aluno e os botões de ação (Avaliar).
