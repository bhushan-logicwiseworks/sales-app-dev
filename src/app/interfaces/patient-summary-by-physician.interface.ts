export interface PatientSummaryByPhysician {
  company: string;
  dob: string;
  entryDate: string;
  firstname: string;
  id: string;
  lastname: string;
  patientStatus: string;
  physicianName: string;
  refId: number;
  salesId: number;
}




export interface PatientSummaryByPhysicianList  {
  name: string;
  patientList: PatientSummaryByPhysician[];
  patientNames: string;
  patientIds: string;
}

export type GetPatientSummaryByPhysicians = PatientSummaryByPhysicianList[];