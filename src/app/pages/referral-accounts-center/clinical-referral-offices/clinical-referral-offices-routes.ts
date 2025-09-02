import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ClinicalReferralOfficesPage } from './clinical-referral-offices.page';

export const ClinicalReferralOfficesRoutes: Routes = [
  {
    path: '',
    component: ClinicalReferralOfficesPage
  },
  {
    path: ':referId',
    loadComponent: () => import('../referral-account-details/referral-account-details.page').then( c => c.ReferralAccountDetailsPage)
  },
];
