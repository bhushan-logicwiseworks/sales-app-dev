import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientStatusPageRoutingModule } from './patient-status-routing.module';
import { PatientStatusPage } from './patient-status.page';

import { IonChip, IonLabel } from "@ionic/angular/standalone";

@NgModule({
    imports: [
    FormsModule,
    PatientStatusPageRoutingModule,
    IonChip,
    IonLabel,
    PatientStatusPage
],
    exports: [PatientStatusPage],
})
export class PatientStatusPageModule { }
