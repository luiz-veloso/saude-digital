import { HealthRecordForm } from "@/components/health-record-form";
import { HealthRecordsList } from "@/components/health-records-list";

export default function Home() {
  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Saude Digital
          </h1>
          <p className="text-muted-foreground">
            Cadastre e gerencie suas informacoes de saude
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="bg-card rounded-xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-semibold mb-6 text-foreground">
              Novo Cadastro
            </h2>
            <HealthRecordForm />
          </section>

          <section className="bg-card rounded-xl shadow-sm border border-border p-6">
            <h2 className="text-xl font-semibold mb-6 text-foreground">
              Registros Cadastrados
            </h2>
            <HealthRecordsList />
          </section>
        </div>
      </div>
    </main>
  );
}
