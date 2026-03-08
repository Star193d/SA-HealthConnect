export const PATIENTS = [
  { id: 'ZA-920101', name: 'Thabo Mbeki', dob: '1992-01-01', gender: 'M', status: 'Active' },
  { id: 'ZA-850512', name: 'Naledi Pandor', dob: '1985-05-12', gender: 'F', status: 'Active' },
  { id: 'ZA-781123', name: 'Cyril Ramaphosa', dob: '1978-11-23', gender: 'M', status: 'Pending' }
];

export const INVOICES = [
  { id: 'INV-001', patient: 'Thabo Mbeki', amount: 4500, status: 'Paid', date: '2023-10-24', icd10: 'J02.9', gateway: 'Netcash', gatewayStatus: 'Success' },
  { id: 'INV-002', patient: 'Naledi Pandor', amount: 1250, status: 'Pending', date: '2023-10-22', icd10: 'I10', gateway: 'Medical Aid', gatewayStatus: 'Pending' },
  { id: 'INV-003', patient: 'Cyril Ramaphosa', amount: 8900, status: 'Overdue', date: '2023-09-15', icd10: 'E11.9', gateway: 'Netcash', gatewayStatus: 'Failed' }
];

export const APPOINTMENTS = [
  { id: 'A-102', patient: 'Thabo Mbeki', dept: 'Outpatient', time: '08:15', status: 'Waiting' },
  { id: 'E-045', patient: 'Unknown (Trauma)', dept: 'Emergency', time: '08:50', status: 'High Priority' }
];

export const LABS = [
  { id: 'LAB-1', patient: 'Thabo Mbeki', test: 'CBC Panel', result: 'Normal', date: '2023-10-20' },
  { id: 'LAB-2', patient: 'Naledi Pandor', test: 'Lipid Profile', result: 'Elevated', date: '2023-10-21' }
];

export const STOCK = [
  { id: 'MED-1', name: 'Amoxicillin 500mg', stock: 45, min: 500, status: 'Low' },
  { id: 'MED-2', name: 'Paracetamol 1g', stock: 1200, min: 200, status: 'Good' }
];

export const STAFF = [
  { id: 'HRH-001', name: 'Dr. Sipho Ndlovu', role: 'CMO', hpcsa: 'MP 0123456', status: 'Active' },
  { id: 'HRH-002', name: 'Sr. Lerato Mokoena', role: 'Head Nurse', hpcsa: 'SANC 98765', status: 'Active' }
];
