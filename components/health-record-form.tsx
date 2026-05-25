"use client";

import { useTransition } from "react";
import { useSWRConfig } from "swr";
import { createHealthRecord } from "@/app/actions";

export function HealthRecordForm() {
  const [isPending, startTransition] = useTransition();
  const { mutate } = useSWRConfig();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await createHealthRecord(formData);
      mutate("/api/health-records");
      const form = document.getElementById("health-form") as HTMLFormElement;
      form?.reset();
    });
  }

  return (
    <form id="health-form" action={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Nome Completo *
          </label>
          <input
            type="text"
            name="fullName"
            required
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Digite seu nome completo"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Data de Nascimento *
          </label>
          <input
            type="date"
            name="birthDate"
            required
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Sexo
          </label>
          <select
            name="gender"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Selecione</option>
            <option value="Masculino">Masculino</option>
            <option value="Feminino">Feminino</option>
            <option value="Outro">Outro</option>
            <option value="Prefiro nao informar">Prefiro nao informar</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Tipo Sanguineo
          </label>
          <select
            name="bloodType"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Selecione</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Plano de Saude
          </label>
          <input
            type="text"
            name="healthInsurance"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Nome do plano"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Numero da Carteirinha
          </label>
          <input
            type="text"
            name="insuranceNumber"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Numero do cartao"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Alergias
          </label>
          <textarea
            name="allergies"
            rows={2}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            placeholder="Liste suas alergias conhecidas"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Condicoes Cronicas
          </label>
          <textarea
            name="chronicConditions"
            rows={2}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            placeholder="Ex: diabetes, hipertensao"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Medicamentos em Uso
          </label>
          <textarea
            name="medications"
            rows={2}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            placeholder="Liste os medicamentos que voce toma"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Contato de Emergencia
          </label>
          <input
            type="text"
            name="emergencyContactName"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Nome do contato"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Telefone de Emergencia
          </label>
          <input
            type="tel"
            name="emergencyContactPhone"
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="(00) 00000-0000"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 px-4 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
      >
        {isPending ? "Salvando..." : "Cadastrar"}
      </button>
    </form>
  );
}
