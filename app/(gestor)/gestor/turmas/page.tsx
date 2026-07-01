import { db } from "@/lib/db";
import { PageHeader } from "@/components/shared/PageHeader";
import { TurmasTable } from "@/components/gestor/TurmasTable";

export default async function GestorTurmasPage() {
  const turmas = await db.turma.findMany({
    include: { curso: true, instrutor: true, _count: { select: { matriculas: true } } },
    orderBy: { dataInicio: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Turmas"
        description="Todas as turmas cadastradas na plataforma."
      />
      <TurmasTable turmas={turmas} />
    </div>
  );
}
