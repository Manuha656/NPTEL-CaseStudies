enum Role {
  Doctor,
  Nurse,
  Admin
}

interface Staff {
  id: number;
  name: string;
  role: Role;
}

const staff: Staff[] = [
  { id: 1, name: "Dr.Rao", role: Role.Doctor },
  { id: 2, name: "Manu", role: Role.Nurse },
  { id: 3, name: "Sonu", role: Role.Admin }
];

function printStaffSummary(staff: Staff[]): void {
  staff.forEach(s => {
    console.log(`Name: ${s.name}, Role: ${Role[s.role]}`);
  });
}

printStaffSummary(staff);
