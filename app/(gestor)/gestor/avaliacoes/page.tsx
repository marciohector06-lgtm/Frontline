import { db } from "@/lib/db";
import { PageHeader } from "@/components/shared/PageHeader";
import { AvaliacoesTable } from "@/components/gestor/AvaliacoesTable";

export default async function GestorAvaliacoesPage() {
  const avaliacoes = await db.avaliacao.findMany({
    include: { curso: true, _count: { select: { questoes: true, tentativas: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Avaliações"
        description="Todas as avaliações cadastradas na plataforma."
      />
      <AvaliacoesTable avaliacoes={avaliacoes} />
    </div>
  );
}
