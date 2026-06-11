export interface PatientRecord {
  name: string;
  age: number;
  treatment: string;
}

export function validatePatientRecord(record: PatientRecord): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!record.name.trim()) errors.name = 'Patient name is required';
  return errors;
}
