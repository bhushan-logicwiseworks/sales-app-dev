import { Routes } from '@angular/router';

import { SubmenuPage } from './submenu.page';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';

export const submenuRoutes: Routes = [
  {
    path: '',
    component: SubmenuPage
  },

      //------------------Report-Center----------------------//
  {
    path: 'pending-patients',
    data: {
      ...PROJECT_ROUTES.REPORTS.PENDINGPATIENTS.LIST.config
    },
    loadComponent: () => import('../reports-center/pending-patients/pending-patients.page').then( c => c.PendingPatientsPage)
  },

  {
    path: 'active-cgm-patients',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/active-cgm-patients/active-cgm-patients.page').then( c => c.ActiveCgmPatientsPage)
  },

  {
    path: 'daily-cummulative-referral-report',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/daily-cummulative-referral-report/daily-cummulative-referral-report.page').then( c => c.DailyCummulativeReferralReportPage)
  },
  {
    path: 'field-sales-commission-report',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/field-sales-commission-report/field-sales-commission-report.page').then( c => c.FieldSalesCommissionReportPage)
  },

  {
    path: 'active-patient-summary-report',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/active-patient-summary-report/active-patient-summary-report.page').then( c => c.ActivePatientSummaryReportPage)
  },
  {
    path: 'not-active-patient-summary-report',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/not-active-patient-summary-report/not-active-patient-summary-report.page').then( c => c.NotActivePatientSummaryReportPage)
  },
  {
    path: 'patient-summary-by-physician',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/patient-summary-by-physician/patient-summary-by-physician.page').then( c => c.PatientSummaryByPhysicianPage)
  },
  {
    path: 'patient-summary-by-referral-office',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/patient-summary-by-referral-office/patient-summary-by-referral-office.page').then( c => c.PatientSummaryByReferralOfficePage)
  },
  {
    path: 'patient-pi-status-report',
    data: {
      ...PROJECT_ROUTES.REPORTS.LIST.config
    },
    loadComponent: () => import('../reports-center/patient-pi-status-report/patient-pi-status-report.page').then( c => c.PatientPiStatusReportPage)
  },

    //------------------Expiring-Documents-Center----------------------//

  {
    path: 'expiring-documents',
    data: {
      ...PROJECT_ROUTES.DOCUMENTS.LIST.config
    },
    loadComponent: () => import('../expiring-documents-center/expiring-documents/expiring-documents.page').then( c => c.ExpiringDocumentsPage)
  },

   //------------------Referral-Center----------------------//

  {
    path: 'referral-offices',
    data: {
      ...PROJECT_ROUTES.REFERRAL.LIST.config
    },
    loadChildren: () => import('../referral-center/referral-offices/referral-offices-routes').then( m => m.referralPfficesRoutes)
  },

   //------------------Referral-Account----------------------//

   {
    path: 'clinical-referral-offices',
    data: {
      ...PROJECT_ROUTES.REFERRALACCOUNTS.LIST.config
    },
    loadChildren: () => import('../referral-accounts-center/clinical-referral-offices/clinical-referral-offices-routes').then( m => m.ClinicalReferralOfficesRoutes)
  },
  {
    path: 'platinum-referral-program-accounts',
    data: {
      ...PROJECT_ROUTES.REFERRALACCOUNTS.LIST.config
    },
    loadChildren: () => import('../referral-accounts-center/platinum-referral-program-accounts/platinum-referral-program-accounts-routes').then( m => m.platinumReferralProgramAccountsRoutes)
  },
  {
    path: 'answers-referral-portal-impersonation-tool',
    data: {
      ...PROJECT_ROUTES.REFERRALACCOUNTS.LIST.config
    },
    loadComponent: () => import('../referral-accounts-center/answers-referral-portal-impersonation-tool/answers-referral-portal-impersonation-tool.page').then( c => c.AnswersReferralPortalImpersonationToolPage)
  },
 

   //------------------Company Dashboard----------------------//
  {
    path: 'referrals-by-month-cgm',
    data: {
      ...PROJECT_ROUTES.DASHBOARD.LIST.config
    },
    loadComponent: () => import('../company-dashboard-center/referrals-by-month-cgm/referrals-by-month-cgm.page').then( c =>c.ReferralsByMonthCgmPage)
  },
  
  {
    path: 'company-kpis',
    data: {
      ...PROJECT_ROUTES.DASHBOARD.LIST.config
    },
    loadComponent: () => import('../company-dashboard-center/company-kpis/company-kpis.page').then( c => c.CompanyKpisPage)
  },
  {
    path: 'document-scanner',
    data: {
      ...PROJECT_ROUTES.UTILITIES.LIST.config
    },
    loadComponent: () => import('../Utilities-center/document-scanner/document-scanner.page').then( c => c.DocumentScannerPage)
  },

];
