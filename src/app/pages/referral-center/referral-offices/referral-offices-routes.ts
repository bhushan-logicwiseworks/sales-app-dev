import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReferralOfficesPage } from './referral-offices.page';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';

export const referralPfficesRoutes: Routes = [
  {
    path: '',
    component: ReferralOfficesPage
  },
  {
    path: ':referId',
    data: { ...PROJECT_ROUTES.REFERRAL.LIST.config },
    loadChildren: () => import('../referral-office-details/referral-office-details-routes').then( r =>r.referralOfficeDetailsRoutes)
  },
];
