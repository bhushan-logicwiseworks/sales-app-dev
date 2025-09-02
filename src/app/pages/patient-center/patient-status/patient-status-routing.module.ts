import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PatientStatusPage } from './patient-status.page';

const routes: Routes = [
  {
    path: '',
    component: PatientStatusPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatientStatusPageRoutingModule {}
