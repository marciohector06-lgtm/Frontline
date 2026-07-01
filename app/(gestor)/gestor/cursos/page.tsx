import { db } from "@/lib/db";
import { PageHeader } from "@/components/shared/PageHeader";
import { CursosTable } from "@/components/gestor/CursosTable";

export default async function GestorCursosPage() {
  const cursos = await db.curso.findMany({
    include: { autor: true, _count: { select: { turmas: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cursos"
        description="Todos os cursos cadastrados na plataforma."
      />
      <CursosTable cursos={cursos} />
    </div>
  );
}
