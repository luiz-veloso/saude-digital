import { neon } from "@neondatabase/serverless";
import { HealthRecordForm } from "@/components/health-record-form";
import { HealthRecordsList } from "@/components/health-records-list";

export const dynamic = "force-dynamic";

async function getHealthRecords() {
  const sql = neon(process.env.DATABASE_URL!);
  const records = await sql`
    SELECT * FROM health_records 
    ORDER BY created_at DESC
  `;
  return records;
}

export default async function Home() {
  const records = await getHealthRecords();

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-2">
            Saúde Digital
          </h1>
          <p className="text-[var(--muted-foreground)]">
            Cadastre e gerencie suas informações de saúde
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="bg-[var(--card)] rounded-xl shadow-sm border border-[var(--border)] p-6">
            <h2 className="text-xl font-semibold mb-6 text-[var(--foreground)]">
              Novo Cadastro
            </h2>
            <HealthRecordForm />
          </section>

          <section className="bg-[var(--card)] rounded-xl shadow-sm border border-[var(--border)] p-6">
            <h2 className="text-xl font-semibold mb-6 text-[var(--foreground)]">
              Registros Cadastrados ({records.length})
            </h2>
            <HealthRecordsList records={records} />
          </section>
        </div>
      </div>
    </main>
  );
}
