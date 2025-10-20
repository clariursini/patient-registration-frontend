import { useState, useRef, type DragEvent, type ChangeEvent, type FormEvent } from 'react';
import { type PatientFormData, type ValidationErrors } from '../types/patient';
import './PatientForm.css';

interface PatientFormProps {
  onSubmit: (data: PatientFormData) => Promise<void>;
  isSubmitting: boolean;
}

export const PatientForm = ({ onSubmit, isSubmitting }: PatientFormProps) => {
  const [formData, setFormData] = useState<PatientFormData>({
    full_name: '',
    email: '',
    phone_country_code: '',
    phone_number: '',
    document_photo: null,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Full name - only letters and spaces
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.full_name)) {
      newErrors.full_name = 'Full name should only contain letters and spaces';
    }

    // Email - must be @gmail.com
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[\w+\-.]+@gmail\.com$/i.test(formData.email)) {
      newErrors.email = 'Email must be a @gmail.com address';
    }

    // Phone country code
    if (!formData.phone_country_code.trim()) {
      newErrors.phone_country_code = 'Country code is required';
    } else if (!/^\+\d{1,4}$/.test(formData.phone_country_code)) {
      newErrors.phone_country_code = 'Must be in format +XXX';
    }

    // Phone number
    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^\d{6,15}$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Must be 6-15 digits';
    }

    // Document photo - JPG only
    if (!formData.document_photo) {
      newErrors.document_photo = 'Document photo is required';
    } else if (!['image/jpeg', 'image/jpg'].includes(formData.document_photo.type)) {
      newErrors.document_photo = 'Only JPG images are allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileSelect = (file: File) => {
    // Validate file type
    if (!['image/jpeg', 'image/jpg'].includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        document_photo: 'Only JPG images are allowed',
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, document_photo: file }));
    setErrors((prev) => ({ ...prev, document_photo: undefined }));

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    await onSubmit(formData);
  };

  const handleReset = () => {
    setFormData({
      full_name: '',
      email: '',
      phone_country_code: '',
      phone_number: '',
      document_photo: null,
    });
    setErrors({});
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="patient-form" noValidate>
      <h2>Add New Patient</h2>

      <div className="form-group">
        <label htmlFor="full_name">
          Full Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="full_name"
          name="full_name"
          value={formData.full_name}
          onChange={handleInputChange}
          className={errors.full_name ? 'error' : ''}
          placeholder="Juan Perez"
          disabled={isSubmitting}
        />
        {errors.full_name && <span className="error-message">{errors.full_name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">
          Email <span className="required">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={errors.email ? 'error' : ''}
          placeholder="juan.perez@gmail.com"
          disabled={isSubmitting}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone_country_code">
            Country Code <span className="required">*</span>
          </label>
          <input
            type="text"
            id="phone_country_code"
            name="phone_country_code"
            value={formData.phone_country_code}
            onChange={handleInputChange}
            className={errors.phone_country_code ? 'error' : ''}
            placeholder="+549"
            disabled={isSubmitting}
          />
          {errors.phone_country_code && (
            <span className="error-message">{errors.phone_country_code}</span>
          )}
        </div>

        <div className="form-group flex-grow">
          <label htmlFor="phone_number">
            Phone Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="phone_number"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleInputChange}
            className={errors.phone_number ? 'error' : ''}
            placeholder="1234567890"
            disabled={isSubmitting}
          />
          {errors.phone_number && <span className="error-message">{errors.phone_number}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>
          Document Photo <span className="required">*</span>
        </label>
        <div
          className={`dropzone ${isDragging ? 'dragging' : ''} ${
            errors.document_photo ? 'error' : ''
          }`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          {previewUrl ? (
            <div className="preview-container">
              <img src={previewUrl} alt="Document preview" className="preview-image" />
              <p className="preview-text">Click or drag to replace</p>
            </div>
          ) : (
            <div className="dropzone-content">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="upload-icon">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <p>Drag & drop your document photo here</p>
              <p className="dropzone-hint">or click to browse (JPG only)</p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg"
            onChange={handleFileInputChange}
            style={{ display: 'none' }}
            disabled={isSubmitting}
          />
        </div>
        {errors.document_photo && <span className="error-message">{errors.document_photo}</span>}
      </div>

      <div className="form-actions">
        <button
          type="button"
          onClick={handleReset}
          className="btn btn-secondary"
          disabled={isSubmitting}
        >
          Clear
        </button>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Add Patient'}
        </button>
      </div>
    </form>
  );
};
