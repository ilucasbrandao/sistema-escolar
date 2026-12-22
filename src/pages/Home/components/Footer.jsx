import { useNavigate } from "react-router-dom";

export function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-sidebar text-[#D9CBB5] text-sm">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <span>&copy; {new Date().getFullYear()} Espaço Ao Pé da Letra. Todos os direitos reservados.</span>
        <button onClick={() => navigate("/login")} className="font-semibold hover:text-white transition min-h-11 px-2">
          Área do aluno e professor
        </button>
      </div>
    </footer>
  );
}
