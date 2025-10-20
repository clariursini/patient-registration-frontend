import { type Patient } from '../types/patient';
import './PatientCard.css';

interface PatientCardProps {
  patient: Patient;
  isExpanded: boolean;
  onToggle: () => void;
}

export const PatientCard = ({ patient, isExpanded, onToggle }: PatientCardProps) => {
  return (
    <div className={`patient-card ${isExpanded ? 'expanded' : ''}`}>
      <div className="patient-card-header" onClick={onToggle}>
        <div className="patient-card-photo">
          {patient.document_photo_url ? (
            <img src={patient.document_photo_url} alt={patient.full_name} />
          ) : (
            <div className="patient-card-photo-placeholder">No Photo</div>
          )}
        </div>
        <div className="patient-card-name">
          <h3>{patient.full_name}</h3>
        </div>
        <button className="expand-btn" aria-label={isExpanded ? 'Collapse' : 'Expand'}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className={isExpanded ? 'rotated' : ''}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {isExpanded && (
        <div className="patient-card-details">
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{patient.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">
              {patient.phone_country_code} {patient.phone_number}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Registered:</span>
            <span className="detail-value">
              {new Date(patient.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
