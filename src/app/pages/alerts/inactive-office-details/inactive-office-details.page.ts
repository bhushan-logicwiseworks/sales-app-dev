import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { InActiveOfficesDataStore as InActiveOfficesDataStore } from '../../patient-center/store/inactive-offices.store';
import { ActivatedRoute } from '@angular/router';
import { getState } from '@ngrx/signals';
import { InactiveOfficesDisplay } from 'src/app/interfaces/inactiveOffices.interface';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem } from '@ionic/angular/standalone';
import { NgIf } from '@angular/common';
import { GlobalIonChipPatientCategoryPage } from '../../global-ion-chip-patient-category/global-ion-chip-patient-category.page';
import { PhoneNumberPipe } from '../../../pipes/phonenumber.pipe';

@Component({
    selector: 'app-inactiveofficedetails',
    templateUrl: './inactive-office-details.page.html',
    styleUrls: ['./inactive-office-details.page.scss'],
    providers: [InActiveOfficesDataStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, NgIf, IonContent, IonList, IonListHeader, IonLabel, IonItem, GlobalIonChipPatientCategoryPage, PhoneNumberPipe]
})
export class InactiveofficedetailsPage implements OnInit {
    readonly store = inject(InActiveOfficesDataStore);
    backDefaultHref = PROJECT_ROUTES.INACTIVEOFFICE.LIST.url
    inActiveOfficeDetails: InactiveOfficesDisplay = {
        id: 0,
        referrerId: 0,
        company: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        phone: '',
        territory: '',
        entryDate: '',
        salesRep: '',
    };

    constructor(
        public userService: UserService,
        private activatedRoute: ActivatedRoute,
        public cdr: ChangeDetectorRef
    ) {
        effect(() => {
            const state = getState(this.store);
            const officeId = this.activatedRoute.snapshot.params['officeId'];
            if (state.entityMap && state.entityMap[officeId]) {
                this.inActiveOfficeDetails = state.entityMap[officeId];
                this.cdr.detectChanges();
            }
        });
    }

    ngOnInit() { }
}
