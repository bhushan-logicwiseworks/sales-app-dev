import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, ToastController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { PatientPiReportStore } from '../store/paitent-pi-report.store';
import { COLORS } from 'src/app/constants/color.constants';
import { PatientDetails } from 'src/app/interfaces/patient.interface';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor, NgClass } from '@angular/common';

@Component({
    selector: 'app-patient-pi-status-report',
    templateUrl: './patient-pi-status-report.page.html',
    styleUrls: ['./patient-pi-status-report.page.scss'],
    providers: [PatientPiReportStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, IonLabel, NgFor, IonItem, IonIcon, IonNote, NgClass]
})
export class PatientPiStatusReportPage implements OnInit {
    readonly store = inject(PatientPiReportStore)

    animation!: string;
    headerColor!: string;
    patients: any;
    salesrepid: any;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    patientStatus?: PatientDetails['patientStatus'] = "P";
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public authService: AuthService,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        public userService: UserService,
    ) {
        addIcons({ personCircleOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openPatient(id: number) {
        this.userService.setNoteSource('pireport');
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: id }),
            {
                state: {
                    color: COLORS.PURPLE
                }
            }
        );
    }
}
