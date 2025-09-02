export interface PatientSummaryByReferralOffice {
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
  
  
  
  
  export interface PatientSummaryByReferralOfficeList  {
    name: string;
    patientList: PatientSummaryByReferralOffice[];
    patientNames: string;
    patientIds: string;
  }
  
  export type GetPatientSummaryByReferralOffice = PatientSummaryByReferralOfficeList[];