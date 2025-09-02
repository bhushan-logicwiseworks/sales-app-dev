export type PatientDetails =  {
  completedPWOReceived: string | null;
  contactAttempt1: string | null;
  contactAttempt2:string | null;
  contactAttempt3:string | null;
  daysToM:number | null;
  dispositionHoldNote:string | null;
  dob:string | null;
  doctor:string | null;
  entryDate:string | null;
  firstname:string | null;
  id:number;
  inactiveDate:string | null;
  inactiveReason:string | null;
  insurance:string | null;
  insuranceVerified:string | null;
  lastname:string | null;
  patientCategory:string | null;
  patientInteview:string | null;
  patientStatus:string | null;
  qualifyingNotesReceived:string | null;
  referAddress:string | null;
  referCity:string | null;
  referCompany:string
  referId:number | null;
  referName:string | null;
  referState:string | null;
  referZip:string | null;
  referralContact:string | null;
  salesId:number | null;

}
 export type GetPatientDetails = PatientDetails[];


export interface PatientDetailsGroupByReferralCompany {
  name: string;
  patientList: PatientDetails[];
  referCompany: string;
  patientIds: string;
}

export type GetPatientDetailsGroupByReferralCompany = PatientDetailsGroupByReferralCompany[];
    
  export interface PatientDoctor {
    firstName: string;
    lastName: string;
    address: string;
    address1: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    fax: string;
  }
  
  export type PatientInsurance ={
    insuranceName: string;
    rank: number;
  }
  
  export interface PatientDates {
    swoDate: string;
    visitNotesDate: string;
    referralDate: string;
    inactiveDate: string;
    lastDosDate: string;
    nextDosDate: string;
  }
  

  export type PatientDocuments = {
    id: number
    documentname: string;
    description: string;
    adddate: string;
    adduserid: string;
  }


  export interface PatientChecklist {
    InitialPatientContactAttempt?: boolean;
    PatientContactAttempt2?: boolean;
    PatientContactAttempt3?: boolean;
    PatientInterview?: boolean;
    InsuranceVerified?: boolean;
    CompletedPWOReceived?: boolean;
    QualifyingNotesReceived?: boolean;
    DispositionHoldNote?: string;
  }
  