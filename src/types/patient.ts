export interface Patient {
  id: number;
  full_name: string;
  email: string;
  phone_country_code: string;
  phone_number: string;
  document_photo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface PatientFormData {
  full_name: string;
  email: string;
  phone_country_code: string;
  phone_number: string;
  document_photo: File | null;
}

export interface ValidationErrors {
  full_name?: string;
  email?: string;
  phone_country_code?: string;
  phone_number?: string;
  document_photo?: string;
}
