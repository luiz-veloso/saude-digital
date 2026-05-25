"use client";

import useSWR from "swr";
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

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function HealthRecordsList() {
  const { data: records, error, isLoading, mutate } = useSWR<HealthRecord[]>(
    "/api/health-records",
    fetcher,
    { refreshInterval: 5000 }
  );
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: number) {
    if (confirm("Tem certeza que deseja excluir este registro?")) {
      startTransition(async () => {
        await deleteHealthRecord(id);
        mutate();
      });
    }
  }

  if (isLoading) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>Carregando registros...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-destructive">
        <p>Erro ao carregar registros.</p>
        <button 
          onClick={() => mutate()} 
          className="text-sm mt-2 underline hover:no-underline"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!records || records.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>Nenhum registro cadastrado ainda.</p>
        <p className="text-sm mt-1">Preencha o formulário para adicionar.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
      <div className="text-sm text-muted-foreground mb-2">
        {records.length} registro(s) encontrado(s)
      </div>
      {records.map((record) => (
        <div
          key={record.id}
          className="p-4 border border-border rounded-lg bg-secondary hover:bg-muted transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-foreground">
              {record.full_name}
            </h3>
            <button
              onClick={() => handleDelete(record.id)}
              disabled={isPending}
              className="text-destructive hover:opacity-70 text-sm font-medium disabled:opacity-50"
            >
              Excluir
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-muted-foreground">Nascimento: </span>
              <span className="text-foreground">
                {new Date(record.birth_date).toLocaleDateString("pt-BR")}
              </span>
            </div>

            {record.gender && (
              <div>
                <span className="text-muted-foreground">Sexo: </span>
                <span className="text-foreground">{record.gender}</span>
              </div>
            )}

            {record.blood_type && (
              <div>
                <span className="text-muted-foreground">Sangue: </span>
                <span className="text-foreground font-medium">
                  {record.blood_type}
                </span>
              </div>
            )}

            {record.health_insurance && (
              <div>
                <span className="text-muted-foreground">Plano: </span>
                <span className="text-foreground">
                  {record.health_insurance}
                </span>
              </div>
            )}
          </div>

          {record.allergies && (
            <div className="mt-2 text-sm">
              <span className="text-muted-foreground">Alergias: </span>
              <span className="text-destructive">{record.allergies}</span>
            </div>
          )}

          {record.chronic_conditions && (
            <div className="mt-1 text-sm">
              <span className="text-muted-foreground">Condicoes: </span>
              <span className="text-foreground">
                {record.chronic_conditions}
              </span>
            </div>
          )}

          {record.medications && (
            <div className="mt-1 text-sm">
              <span className="text-muted-foreground">Medicamentos: </span>
              <span className="text-foreground">{record.medications}</span>
            </div>
          )}

          {record.emergency_contact_name && (
            <div className="mt-2 pt-2 border-t border-border text-sm">
              <span className="text-muted-foreground">Emergencia: </span>
              <span className="text-foreground">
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
