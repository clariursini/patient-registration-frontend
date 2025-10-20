import { useState, useEffect } from 'react';
import { type Patient, type PatientFormData } from './types/patient';
import { patientApi } from './services/api';
import { PatientCard } from './components/PatientCard';
import { PatientForm } from './components/PatientForm';
import { Modal } from './components/Modal';
import './App.css';

function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [expandedPatientId, setExpandedPatientId] = useState<number | null>(null);
  const [modal, setModal] = useState<{
    isOpen: boolean;
    type: 'success' | 'error';
    message: string;
  }>({
    isOpen: false,
    type: 'success',
    message: '',
  });

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      const data = await patientApi.getAll();
      setPatients(data);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
      setModal({
        isOpen: true,
        type: 'error',
        message: 'Failed to load patients. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleSubmit = async (formData: PatientFormData) => {
    try {
      setIsSubmitting(true);
      const response = await patientApi.create(formData);

      setModal({
        isOpen: true,
        type: 'success',
        message: response.message || 'Patient registered successfully!',
      });

      setShowForm(false);
      await fetchPatients(); // Refresh the list
    } catch (error) {
      setModal({
        isOpen: true,
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to register patient',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Patient Registration System</h1>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="actions-bar">
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn btn-primary btn-add-patient"
            >
              {showForm ? 'Cancel' : '+ Add Patient'}
            </button>
          </div>

          {showForm && (
            <div className="form-container">
              <PatientForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            </div>
          )}

          <div className="patients-section">
            <h2>Registered Patients</h2>

            {isLoading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading patients...</p>
              </div>
            ) : patients.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="empty-icon">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h3>No patients registered yet</h3>
                <p>Click "Add Patient" to register your first patient</p>
              </div>
            ) : (
              <div className="patients-grid">
                {patients.map((patient) => (
                  <PatientCard
                    key={patient.id}
                    patient={patient}
                    isExpanded={expandedPatientId === patient.id}
                    onToggle={() => setExpandedPatientId(expandedPatientId === patient.id ? null : patient.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Modal
        isOpen={modal.isOpen}
        onClose={closeModal}
        type={modal.type}
        message={modal.message}
      />
    </div>
  );
}

export default App;
