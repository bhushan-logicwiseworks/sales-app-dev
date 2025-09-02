import { Component, Input, OnInit } from '@angular/core';
import { PatientDetails } from 'src/app/interfaces/patient.interface';
import { NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { IonChip, IonLabel } from '@ionic/angular/standalone';

@Component({
    selector: 'app-patient-status',
    templateUrl: './patient-status.page.html',
    styleUrls: ['./patient-status.page.scss'],
    imports: [NgIf, NgSwitch, NgSwitchCase, IonChip, IonLabel]
})
export class PatientStatusPage implements OnInit {
    @Input()
    patientStatus?: PatientDetails['patientStatus'];
    @Input()
    isPatientDetailsScreen?: boolean
    constructor() { }

    ngOnInit() {
    }

}
