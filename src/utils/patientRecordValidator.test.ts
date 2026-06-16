import { validatePatientRecord } from './patientRecordValidator';

describe('Patient Record Validator', () => {
  it('should enforce valid age bounds', () => {
    const errors = validatePatientRecord({ name: 'Jane Doe', age: 200, treatment: 'Dental crown' });
    expect(errors.age).toBeDefined();
  });
});
