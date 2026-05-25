"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";

export async function createHealthRecord(formData: FormData) {
  const sql = neon(process.env.DATABASE_URL!);

  const fullName = formData.get("fullName") as string;
  const birthDate = formData.get("birthDate") as string;
  const gender = formData.get("gender") as string;
  const bloodType = formData.get("bloodType") as string;
  const allergies = formData.get("allergies") as string;
  const chronicConditions = formData.get("chronicConditions") as string;
  const medications = formData.get("medications") as string;
  const emergencyContactName = formData.get("emergencyContactName") as string;
  const emergencyContactPhone = formData.get("emergencyContactPhone") as string;
  const healthInsurance = formData.get("healthInsurance") as string;
  const insuranceNumber = formData.get("insuranceNumber") as string;

  await sql`
    INSERT INTO health_records (
      full_name,
      birth_date,
      gender,
      blood_type,
      allergies,
      chronic_conditions,
      medications,
      emergency_contact_name,
      emergency_contact_phone,
      health_insurance,
      insurance_number
    ) VALUES (
      ${fullName},
      ${birthDate},
      ${gender},
      ${bloodType},
      ${allergies},
      ${chronicConditions},
      ${medications},
      ${emergencyContactName},
      ${emergencyContactPhone},
      ${healthInsurance},
      ${insuranceNumber}
    )
  `;

  revalidatePath("/");
  return { success: true };
}

export async function deleteHealthRecord(id: number) {
  const sql = neon(process.env.DATABASE_URL!);
  
  await sql`DELETE FROM health_records WHERE id = ${id}`;
  
  revalidatePath("/");
  return { success: true };
}
