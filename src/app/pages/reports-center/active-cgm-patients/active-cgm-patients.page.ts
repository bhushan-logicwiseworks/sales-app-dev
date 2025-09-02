import { HttpClient } from '@angular/common/http';
import { Component, OnInit, effect, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, ToastController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonItem, IonLabel, IonNote, IonChip } from '@ionic/angular/standalone';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { ActiveCGMPatientsStore } from '../store/active-cgm-paitents.store';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { getState } from '@ngrx/signals';
import { ActiveCGMPatients, GetActiveCGMPatients } from 'src/app/interfaces/active-cgm-patient.interface';
import { PatientDetails } from 'src/app/interfaces/patient.interface';
import { UserService } from 'src/app/service/user.service';
import { NgIf, NgFor } from '@angular/common';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';

@Component({
    selector: 'app-active-cgm-patients',
    templateUrl: './active-cgm-patients.page.html',
    styleUrls: ['./active-cgm-patients.page.scss'],
    providers: [ActiveCGMPatientsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, NgIf, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, NgFor, IonItem, IonLabel, IonNote, IonChip]
})
export class ActiveCgmPatientsPage implements OnInit {
    readonly store = inject(ActiveCGMPatientsStore)

    animation!: string;
    headerColor!: string;
    salesrepid: any;
    activeCGMPatients: GetActiveCGMPatients = []
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    patientStatus?: PatientDetails['patientStatus'] = "A";
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        public userService: UserService
    ) {
        effect(() => {
            const state = getState(this.store);
            this.activeCGMPatients = state.activeCGMPatients
            this.loadingService.hideLoader()
        });

    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        // this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

}
