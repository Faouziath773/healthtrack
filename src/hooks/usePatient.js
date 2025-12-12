import { useState } from 'react';

// Liste de patients/devices simulés
const PATIENTS = [
  { id: '1', name: 'Patient #001', device: 'Device-A1', status: 'online' },
  { id: '2', name: 'Patient #002', device: 'Device-B2', status: 'online' },
  { id: '3', name: 'Patient #003', device: 'Device-C3', status: 'offline' },
  { id: '4', name: 'Patient #004', device: 'Device-D4', status: 'online' },
];

export const usePatient = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(PATIENTS[0].id);

  const selectedPatient = PATIENTS.find(p => p.id === selectedPatientId) || PATIENTS[0];

  return {
    patients: PATIENTS,
    selectedPatient,
    setSelectedPatientId,
  };
};

