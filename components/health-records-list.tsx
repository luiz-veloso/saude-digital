"use client";

import { useTransition } from "react";
import { deleteHealthRecord } from "@/app/actions";

interface HealthRecord {
  id: number;
  full_name: string;
  birth_date: string;
  gender: string | null;
  blood_type: string | null;
  allergies: string | null;
  chronic_conditions: string | null;
  medications: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  health_insurance: string | null;
  insurance_number: string | null;
  created_at: string;
}

interface HealthRecordsListProps {
  records: HealthRecord[];
}

export function HealthRecordsList({ records }: HealthRecordsListProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: number) {
    if (confirm("Tem certeza que deseja excluir este registro?")) {
      startTransition(async () => {
        await deleteHealthRecord(id);
      });
    }
  }

  if (records.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--muted-foreground)]">
        <p>Nenhum registro cadastrado ainda.</p>
        <p className="text-sm mt-1">Preencha o formulário para adicionar.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
      {records.map((record) => (
        <div
          key={record.id}
          className="p-4 border border-[var(--border)] rounded-lg bg-[var(--secondary)] hover:bg-[var(--muted)] transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-[var(--foreground)]">
              {record.full_name}
            </h3>
            <button
              onClick={() => handleDelete(record.id)}
              disabled={isPending}
              className="text-[var(--destructive)] hover:opacity-70 text-sm font-medium disabled:opacity-50"
            >
              Excluir
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-[var(--muted-foreground)]">Nascimento: </span>
              <span className="text-[var(--foreground)]">
                {new Date(record.birth_date).toLocaleDateString("pt-BR")}
              </span>
            </div>

            {record.gender && (
              <div>
                <span className="text-[var(--muted-foreground)]">Sexo: </span>
                <span className="text-[var(--foreground)]">{record.gender}</span>
              </div>
            )}

            {record.blood_type && (
              <div>
                <span className="text-[var(--muted-foreground)]">Sangue: </span>
                <span className="text-[var(--foreground)] font-medium">
                  {record.blood_type}
                </span>
              </div>
            )}

            {record.health_insurance && (
              <div>
                <span className="text-[var(--muted-foreground)]">Plano: </span>
                <span className="text-[var(--foreground)]">
                  {record.health_insurance}
                </span>
              </div>
            )}
          </div>

          {record.allergies && (
            <div className="mt-2 text-sm">
              <span className="text-[var(--muted-foreground)]">Alergias: </span>
              <span className="text-[var(--destructive)]">{record.allergies}</span>
            </div>
          )}

          {record.chronic_conditions && (
            <div className="mt-1 text-sm">
              <span className="text-[var(--muted-foreground)]">Condições: </span>
              <span className="text-[var(--foreground)]">
                {record.chronic_conditions}
              </span>
            </div>
          )}

          {record.medications && (
            <div className="mt-1 text-sm">
              <span className="text-[var(--muted-foreground)]">Medicamentos: </span>
              <span className="text-[var(--foreground)]">{record.medications}</span>
            </div>
          )}

          {record.emergency_contact_name && (
            <div className="mt-2 pt-2 border-t border-[var(--border)] text-sm">
              <span className="text-[var(--muted-foreground)]">Emergência: </span>
              <span className="text-[var(--foreground)]">
                {record.emergency_contact_name}
                {record.emergency_contact_phone && ` - ${record.emergency_contact_phone}`}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
