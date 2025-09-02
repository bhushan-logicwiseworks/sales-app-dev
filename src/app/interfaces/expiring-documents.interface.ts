export interface ExpiringDocument {
cmnExpire:string;
company:string;
dob: string;
firstname:string;
id:number
lastname:string;
notesExpireDate:string;
patientStatus:string;
physicianName:string;
refID:number;
salesId:number;
}

export interface GroupByExpiringDocumentList  {
    name: string;
    expiringDocumentList: ExpiringDocument[];
    companyName: string;
    companyId: string;
  }
  
  export type GetExpiringDocuments = GroupByExpiringDocumentList[];