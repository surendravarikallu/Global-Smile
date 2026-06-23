export interface PatientRecord {
  name: string;
  age: number;
  treatment: string;
}

export function validatePatientRecord(record: PatientRecord): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!record.name.trim()) errors.name = 'Patient name is required';
  if (record.age < 0 || record.age > 150) errors.age = 'Age must be between 0 and 150';
  if (!record.treatment.trim()) errors.treatment = 'Treatment field cannot be blank';
  return errors;
}
