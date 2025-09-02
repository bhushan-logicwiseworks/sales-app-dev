export type ReferralAccountDetail =  {
  address:string;
  city:string;
  company:string;
  email:string;
  fax:string;
  firstName:string;
  id:number;
  lastName:string;
  lastReferralSent:string;
  phone:string;
  state:string
  totalReferrals:number;
  totalReferralsLast12Months:number;
  totalReferralsLast12Weeks:number;
  zip:string
  }
  
export type GetReferralAccountDetails = ReferralAccountDetail[];



export type PatientReferral12Month =  {
  count:number;
  month:string;
  territory:string;
  year:string;
  }
  

export type GetPatientReferral12Month = PatientReferral12Month[];



export type MonthlyPercentage =  {
  month:string;
  percent:number;
  }

  export type GetMonthlyPercentages = MonthlyPercentage[];
  