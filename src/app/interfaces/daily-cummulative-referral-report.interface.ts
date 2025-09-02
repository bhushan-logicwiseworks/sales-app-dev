export interface DailyCummulativeReferralReport {
  pid: number;
  portalUser: number;
  referralAddress: any;
  referralCity: string;
  referralClinic: string;
  referralDate: string;
  referralId: number;
  referralMethod: string;
  referralName: string;
  referralState: string;
}

export type DailyCummulativeReferralReports = DailyCummulativeReferralReport[];
