import { useParams } from "react-router-dom";

interface DoctorPatientParams extends Record<string, string | undefined> {
  doctorId: string;
  patientId: string;
}

export default function DoctorPatientDetails() {
  const { doctorId, patientId } = useParams<DoctorPatientParams>();

  if (!doctorId || !patientId) {
    return <div>Missing parameters in URL</div>;
  }

  const numericDoctorId = Number(doctorId);
  const numericPatientId = Number(patientId);

  if (isNaN(numericDoctorId) || isNaN(numericPatientId)) {
    return <div>Invalid Doctor ID or Patient ID (must be numbers)</div>;
  }

  return (
    <div>
      <h1>Doctor ID: {numericDoctorId}</h1>
      <h2>Patient ID: {numericPatientId}</h2>
      <p>Fetching appointment details...</p>
    </div>
  );
}
