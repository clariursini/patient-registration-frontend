import { type Patient, type PatientFormData } from '../types/patient';

const API_BASE_URL = 'http://localhost:3000/api/v1';

export const patientApi = {
  async getAll(): Promise<Patient[]> {
    const response = await fetch(`${API_BASE_URL}/patients`);
    if (!response.ok) throw new Error('Failed to fetch patients');
    return response.json();
  },

  async create(data: PatientFormData): Promise<{ message: string; patient: Patient }> {
    const formData = new FormData();
    formData.append('patient[full_name]', data.full_name);
    formData.append('patient[email]', data.email);
    formData.append('patient[phone_country_code]', data.phone_country_code);
    formData.append('patient[phone_number]', data.phone_number);
    if (data.document_photo) {
      formData.append('patient[document_photo]', data.document_photo);
    }

    const response = await fetch(`${API_BASE_URL}/patients`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors?.join(', ') || 'Failed to create patient');
    }

    return response.json();
  },
};
