import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRoundPlus,
  Users,
  Wallet,
  GraduationCap,
} from "lucide-react";

import { Button } from "../../components/Button";
import { Container, Title } from "../../components/Container";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { useTeachers } from "../../hooks/Teacher/useTeachers";
import { TeacherFilters } from "./components/TeacherFilters";
import { TeacherItem } from "./components/TeacherItem";
import { formatarParaBRL } from "../../utils/format";
import { useResumoEquipe } from "../../hooks/Teacher/useResumoEquipe";

export function Professores() {
  const navigate = useNavigate();
  const {
    teachers,
    totalCount,
    isLoading,
    searchTerm,
    setSearchTerm,
    showInactive,
    setShowInactive,
    turnoFilter,
    setTurnoFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    temFiltroAtivo,
    limparFiltros,
    handleDelete,
  } = useTeachers(10);
  const [alvoExcluir, setAlvoExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);
  const resumo = useResumoEquipe();

  return (
    <Container>
      {/* Cabeçalho */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
        <div>
          <Title level={1} className="!mb-1">Professores</Title>
          <p className="text-slate-500">Equipe, turnos e salários.</p>
        </div>
        <Button onClick={() => navigate("/app/professores/cadastrar")} className="w-full sm:w-auto">
          <UserRoundPlus className="w-5 h-5" />
          <span>Novo professor</span>
        </Button>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {[
          { t: "Professores ativos", v: String(resumo.ativos), s: resumo.manha === 1 ? "1 no turno da manhã" : `${resumo.manha} no turno da manhã`, i: Users, c: "bg-blue-50 text-blue-700" },
          { t: "Folha mensal prevista", v: formatarParaBRL(resumo.folha), s: "Soma dos salários ativos", i: Wallet, c: "bg-[#FDF1DC] text-[#8A5300]" },
          { t: "Alunos por professor", v: String(resumo.media), s: "Média atual", i: GraduationCap, c: "bg-[#E3F4EA] text-[#1F7A52]" },
        ].map((k) => (
          <div key={k.t} className="bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] p-5 flex flex-col gap-3 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-bold text-slate-500">{k.t}</p>
              <span className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${k.c}`}>
                <k.i className="w-[18px] h-[18px]" />
              </span>
            </div>
            <h3 className="text-[26px] sm:text-[28px] leading-tight font-extrabold text-slate-800 tabular-nums">{k.v}</h3>
            <p className="text-sm text-slate-500">{k.s}</p>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <TeacherFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        turnoFilter={turnoFilter}
        setTurnoFilter={setTurnoFilter}
        showInactive={showInactive}
        setShowInactive={setShowInactive}
        temFiltroAtivo={temFiltroAtivo}
        limparFiltros={limparFiltros}
      />

      {/* Tabela de Professores */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]">
        <ul className="divide-y divide-slate-100">
          <li className="hidden md:grid grid-cols-12 gap-4 px-5 py-3.5 bg-slate-50 font-bold text-xs text-slate-500 uppercase tracking-wider">
            <span className="col-span-4">Professor</span>
            <span className="col-span-2">Turno</span>
            <span className="col-span-2">Alunos</span>
            <span className="col-span-2 text-right">Salário</span>
            <span className="col-span-1">Situação</span>
            <span className="col-span-1 text-right">Ações</span>
          </li>

          {isLoading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2" />
              <p className="text-sm text-slate-400">
                Carregando lista de professores...
              </p>
            </div>
          ) : teachers.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-500 font-medium">
                Nenhum professor encontrado
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Tente ajustar a busca ou limpar os filtros selecionados.
              </p>
            </div>
          ) : (
            teachers.map((teacher) => (
              <TeacherItem
                key={teacher.id}
                teacher={teacher}
                onClick={() => navigate(`/app/professores/${teacher.id}`)}
                onEdit={(id) => navigate(`/app/professores/editar/${id}`)}
                onDelete={(id) => setAlvoExcluir(teachers.find((t) => t.id === id) || null)}
              />
            ))
          )}
        </ul>
        {!isLoading && teachers.length > 0 && (
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-200 text-sm text-slate-500">
            <span>
              Mostrando {(currentPage - 1) * 10 + 1}–{(currentPage - 1) * 10 + teachers.length} de {totalCount} professor{totalCount !== 1 ? "es" : ""}
            </span>
            <span className="flex gap-2">
              <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>Anterior</Button>
              <Button variant="outline" size="sm" disabled={currentPage >= totalPages} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>Próxima</Button>
            </span>
          </div>
        )}
      </div>

      <ConfirmDialog
        aberto={!!alvoExcluir}
        titulo={`Remover ${alvoExcluir?.nome ?? "professor(a)"}?`}
        descricao="O cadastro e as credenciais de acesso associadas também serão removidos. Essa ação não pode ser desfeita."
        textoConfirmar="Remover professor(a)"
        perigo
        carregando={excluindo}
        onConfirmar={async () => {
          setExcluindo(true);
          await handleDelete(alvoExcluir.id);
          setExcluindo(false);
          setAlvoExcluir(null);
        }}
        onCancelar={() => setAlvoExcluir(null)}
      />
    </Container>
  );
}
