export interface ReferralOffice {
    referrerId: number;
    company: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    fax: string;
    email: string;
    territory: string;
    entryDate: string;
    lastReferDate:string;
    notes:string;
    platinum:string;
    portalUser:string;

  }

  
  export type GetReferralOffices = ReferralOffice[];