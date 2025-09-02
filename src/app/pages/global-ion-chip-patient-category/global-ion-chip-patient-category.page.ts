import { Component, Input, OnInit } from '@angular/core';
import { NgSwitch, NgSwitchCase } from '@angular/common';
import { IonChip, IonLabel } from '@ionic/angular/standalone';

@Component({
    selector: 'app-global-ion-chip-patient-category',
    templateUrl: './global-ion-chip-patient-category.page.html',
    styleUrls: ['./global-ion-chip-patient-category.page.scss'],
    imports: [NgSwitch, NgSwitchCase, IonChip, IonLabel]
})
export class GlobalIonChipPatientCategoryPage implements OnInit {
    @Input() category!: string;

    constructor() { }

    ngOnInit() {
    }

}
