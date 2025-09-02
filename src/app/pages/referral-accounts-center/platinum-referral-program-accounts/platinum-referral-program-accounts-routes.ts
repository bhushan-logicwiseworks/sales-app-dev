import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PlatinumReferralProgramAccountsPage } from './platinum-referral-program-accounts.page';

export const platinumReferralProgramAccountsRoutes: Routes = [
  {
    path: '',
    component: PlatinumReferralProgramAccountsPage
  },
  {
    path: ':referId',
    loadComponent: () => import('../referral-account-details/referral-account-details.page').then( c => c.ReferralAccountDetailsPage)
  },
];
