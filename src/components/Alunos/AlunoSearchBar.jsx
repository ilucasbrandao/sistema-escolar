import { Search, X } from "lucide-react";

export function AlunoSearchBar({ busca, setBusca }) {
  return (
    <div className="relative w-full md:w-72">
      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        placeholder="Buscar aluno por nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className="w-full pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition shadow-xs"
      />
      {busca && (
        <button
          onClick={() => setBusca("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// Campo de pesquisa com botão para limpar a busca.
