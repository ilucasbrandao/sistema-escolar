import { useEffect, useState } from "react";
import api from "../../services/api";

/** Números dos cards da tela de professores (equipe ativa, folha e média de alunos) */
export function useResumoEquipe() {
  const [resumo, setResumo] = useState({ ativos: 0, manha: 0, folha: 0, media: 0 });

  useEffect(() => {
    let vivo = true;
    api
      .get("/professores")
      .then(({ data }) => {
        if (!vivo) return;
        const ativos = (Array.isArray(data) ? data : []).filter((t) => t.status === "ativo");
        const alunos = ativos.reduce((s, t) => s + (t._count?.professores_alunos || 0), 0);
        setResumo({
          ativos: ativos.length,
          manha: ativos.filter((t) => (t.turno || "").toLowerCase().startsWith("manh")).length,
          folha: ativos.reduce((s, t) => s + Number(t.salario || 0), 0),
          media: ativos.length ? Math.round(alunos / ativos.length) : 0,
        });
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, []);

  return resumo;
}
