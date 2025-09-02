import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReferralOfficeDetailsPage } from './referral-office-details.page';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';

export const referralOfficeDetailsRoutes: Routes = [
  {
    path: '',
    component: ReferralOfficeDetailsPage
  },
  {
    path: ':edit',
    data: { 
      ...PROJECT_ROUTES.REFERRAL.EDITREFERRALOFFICEDETAILS
    },
    loadComponent: () => import('../referral-office-edit/referral-office-edit.page').then( c => c.ReferralOfficeEditPage)
  },

];

