import { Sparkles } from "lucide-react";
import { Title, Paragraph } from "../Container";

export function AlunoHeader() {
  return (
    <div>
      <Title level={2}>Meus Alunos Acompanhados</Title>
      <Paragraph muted size="base">
        Gerencie o progresso pedagógico e preencha as avaliações dos seus
        alunos.
      </Paragraph>
    </div>
  );
}

// Título, mensagem de boas-vindas e badge do tutor.
