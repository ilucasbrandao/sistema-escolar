import { useState, useEffect, useMemo, useCallback } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import { paginate } from "../../utils/paginate";

export function useTeachers(itemsPerPage = 10) {
  const [teachers, setTeachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showInactive, setShowInactive] = useState(false);
  const [turnoFilter, setTurnoFilter] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Carga inicial dos dados
  useEffect(() => {
    let isMounted = true;

    async function getTeachers() {
      try {
        setIsLoading(true);
        const { data } = await api.get("/professores");
        if (isMounted) setTeachers(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("❌ Erro ao buscar professores:", error.message);
        toast.error("Não foi possível carregar a lista de professores.");
      } finally {
        // CORRIGIDO: Era 'font-medium {'
        if (isMounted) setIsLoading(false);
      }
    }

    getTeachers();

    return () => {
      isMounted = false;
    };
  }, []);

  // Reset de página ao filtrar
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, showInactive, turnoFilter]);

  // Filtragem e ordenação
  const filteredTeachers = useMemo(() => {
    return teachers
      .filter((teacher) => {
        // Garantia de que teacher existe para evitar quebras
        if (!teacher) return false;

        const matchesSearch = (teacher.nome || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        const matchesStatus = showInactive
          ? teacher.status === "inativo"
          : teacher.status === "ativo";

        const matchesTurno =
          turnoFilter === "todos" ||
          (teacher.turno &&
            teacher.turno.toLowerCase() === turnoFilter.toLowerCase());

        return matchesSearch && matchesStatus && matchesTurno;
      })
      .sort((a, b) => (a.nome || "").localeCompare(b.nome || ""));
  }, [teachers, searchTerm, showInactive, turnoFilter]);

  // Paginação memorizada para evitar recálculos desnecessários
  const paginatedTeachers = useMemo(() => {
    return paginate(filteredTeachers, currentPage, itemsPerPage);
  }, [filteredTeachers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage);
  const temFiltroAtivo =
    searchTerm !== "" || turnoFilter !== "todos" || showInactive;

  // Funções estveis com useCallback
  const limparFiltros = useCallback(() => {
    setSearchTerm("");
    setTurnoFilter("todos");
    setShowInactive(false);
    setCurrentPage(1);
  }, []);

  const handleDelete = useCallback(async (id) => {
    // A confirmação é feita na tela (ConfirmDialog); aqui só se executa a exclusão
    try {
      await api.delete(`/professores/${id}`);
      setTeachers((prev) => prev.filter((t) => t.id !== id));
      toast.success("Professor(a) removido(a).");
      return true;
    } catch (error) {
      console.error("❌ Erro ao excluir professor:", error);
      toast.error(
        error.response?.data?.message ||
          "Erro ao excluir professor(a). Verifique se existem registros vinculados.",
      );
      return false;
    }
  }, []);

  return {
    teachers: paginatedTeachers,
    totalCount: filteredTeachers.length,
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
  };
}
