import { Routes } from '@angular/router';
import { PatientDetailsPage } from './patient-details.page';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';

export const patientDetailsRoutes: Routes = [
  {
    path: '',
    component: PatientDetailsPage
  },
  {
    path: 'referral-office-details/color/referId/edit',
    component: PatientDetailsPage
  },
  {
    path: 'referral-office-details/color/referId',
    component: PatientDetailsPage
  },
  {
    path: ':color/:referral-office-details/:referId',
    data: { ...PROJECT_ROUTES.PATIENTS.REFERRALOFFICE.LIST.config },
    loadChildren: () => import('../../referral-center/referral-office-details/referral-office-details-routes').then( c =>c.referralOfficeDetailsRoutes)
  },

  {
    path: ':edit',
    data: { 
      ...PROJECT_ROUTES.PATIENTS.EDITREFERRALOFFICEDETAILS.LIST.config 
    },
    loadComponent: () => import('../../referral-center/referral-office-edit/referral-office-edit.page').then( c => c.ReferralOfficeEditPage)
  },
];
