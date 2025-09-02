import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PatientsPage } from './patients.page';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';

export const patientsRoutes: Routes = [
  {
    path: '',
    component: PatientsPage
  },
    {
    path: ':patId',
    data: {
      ...PROJECT_ROUTES.PATIENTS.VIEW.config
    },
    loadChildren: () => import('../patient-details/patient-details-routes').then( m => m.patientDetailsRoutes)
  },


];
