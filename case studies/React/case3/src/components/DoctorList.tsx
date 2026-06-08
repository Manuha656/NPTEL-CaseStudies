import { Link } from "react-router-dom";

const doctors = [
  { id: 101, name: "Dr. Smith" },
  { id: 102, name: "Dr. Brown" },
];

export default function DoctorList() {
  return (
    <div>
      <h1>Doctors List</h1>
      <ul>
        {doctors.map((doc) => (
          <li key={doc.id}>
            {doc.name} —
            <Link to={`/doctors/${doc.id}/patients/201`}>
              View Patient 201
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
