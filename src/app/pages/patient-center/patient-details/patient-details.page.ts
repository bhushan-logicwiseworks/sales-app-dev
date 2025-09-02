import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    Input,
    OnInit,
    effect,
    inject,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    PatientDates,
    PatientDetails,
    PatientDoctor,
    PatientDocuments,
    PatientInsurance,
} from 'src/app/interfaces/patient.interface';
import { ShowPdfPage } from '../../show-pdf/show-pdf.page';
import { ContactNotePage } from '../../contact-note/contact-note.page';
import { PatientDetailsStore } from '../store/patient.details.store';
import { getState } from '@ngrx/signals';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { AlertControllerService } from 'src/app/service/alert.service';
import { _, TranslateService } from '@ngx-translate/core';
import { endpoint } from 'src/global/endpoints';
import { ReusableFunctionService } from 'src/app/service/reusable-functions.service';
import { Browser } from '@capacitor/browser';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSegment, IonSegmentButton, IonLabel, IonContent, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonText, IonIcon, IonTextarea, IonFab, IonFabButton } from '@ionic/angular/standalone';
import { LoadingService } from 'src/app/service/loading.service';
import { addIcons } from "ionicons";
import { ellipsisVertical, callOutline, checkmarkCircle, downloadOutline, add } from "ionicons/icons";
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, NgClass, DatePipe } from '@angular/common';
import { PatientStatusPage } from '../patient-status/patient-status.page';
import { GlobalIonChipPatientCategoryPage } from '../../global-ion-chip-patient-category/global-ion-chip-patient-category.page';
import { DateFormatPipe } from '../../../pipes/dateformat.pipe';
import { PhoneNumberPipe } from '../../../pipes/phonenumber.pipe';
import { ExpiringDatePipe } from '../../../pipes/expiring-date.pipe';

@Component({
    selector: 'app-patient-details',
    templateUrl: './patient-details.page.html',
    styleUrls: ['./patient-details.page.scss'],
    providers: [PatientDetailsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSegment, FormsModule, IonSegmentButton, IonLabel, IonContent, NgIf, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonText, PatientStatusPage, GlobalIonChipPatientCategoryPage, NgFor, NgClass, IonIcon, IonTextarea, IonFab, IonFabButton, DateFormatPipe, PhoneNumberPipe, DatePipe, ExpiringDatePipe]
})
export class PatientDetailsPage implements OnInit {
    readonly store = inject(PatientDetailsStore);
    headerColor = '';
    patId!: string | null;
    title!: string;
    selectSegment = 'details';
    patientDetails: PatientDetails | null = null;
    patientDoctor: PatientDoctor | null = null;
    patInsurance: PatientInsurance[] = [];
    patientDates: PatientDates | null = null;
    patNotes!: any[];
    patDocuments: PatientDocuments[] = [];
    patOrders!: any[];
    source: string = '';
    backDefaultHref: string = '';


    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public alertControllerService: AlertControllerService,
        // public iab: InAppBrowser,
        // public safariViewController: SafariViewController,
        public translateService: TranslateService,
        public reusableFunctionService: ReusableFunctionService,
        public cdr: ChangeDetectorRef,
        public navCtrl: NavController,
        public loadingService: LoadingService,

    ) {
        effect(() => {
            const state = getState(this.store);
            this.patientDetails = state.patientInfo;
            this.patientDoctor = state.patientDoctorInfo;
            this.patInsurance = state.patientInsurances;
            this.patientDates = state.patientDates;
            this.patNotes = state.patientNotes;
            this.patOrders = state.patientOrders;
            this.patDocuments = this.store.entities();
            this.cdr.detectChanges();
        });
        addIcons({ ellipsisVertical, callOutline, checkmarkCircle, downloadOutline, add });

    }

    ngOnInit() {
        this.loadPatientDetails();
        // this.headerColor = PROJECT_ROUTES.PATIENTS.LIST.config.color
        this.backDefaultHref = PROJECT_ROUTES.PATIENTS.LIST.url
    }

    loadPatientDetails(): void {
        this.patId = this.activatedRoute.snapshot.params['patId'];
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        const colorFromState = this.router.getCurrentNavigation()!.extras?.state?.['color'];
        if (colorFromState) {
            this.headerColor = colorFromState;
        }
        this.store.loadPatientDetails(this.patId as string);
    }

    handleToggle(res: any) {
        if (res == 'Y') {
            return true;
        } else {
            return false;
        }
    }

    segmentChanged(event: any) {
        //console.log(event);
    }

    viewDoc(docId: number) {
        this.alertControllerService.openDocModal(
            docId,
            this.headerColor,
            ShowPdfPage
        );
    }

    async openNoteModal() {
        const data = await this.alertControllerService.openModel(
            this.patId,
            this.headerColor,
            this.source,
            ContactNotePage
        )
        if (data.isSaveData == true) {
            this.store.loadPatientDetails(this.patId as string)
            this.loadingService.hideLoader();
        }

    }

    openReferralOffice(id: any) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.REFERRALOFFICE.VIEW.urlCreator({ referId: id, patientId: this.patId, headerColor: this.headerColor }),
        );

        // this.router.navigateByUrl(
        //   PROJECT_ROUTES.PATIENTS.REFERRALOFFICE.VIEW.urlCreator({referId: id,patientId:this.patId}),
        // );
    }

    // sendFax(id: number, docId: number) {
    //   if (docId == 1) {
    //     this.alertControllerService
    //       .presentActionSheet(
    //         id,
    //         this.translateService.instant('SENDFAX'),
    //         this.translateService.instant('DESTRUCTIVE'),
    //         this.translateService.instant('CANCLE'),
    //         this.translateService.instant('CANCLE')
    //       )
    //       .then((res) => {
    //         if (res) {
    //           this.store.sendVisitNotes(id);
    //         }
    //       });
    //   } else {
    //     this.alertControllerService
    //       .presentActionSheet(
    //         id,
    //         this.translateService.instant('SENDFAXSWO'),
    //         this.translateService.instant('DESTRUCTIVE'),
    //         this.translateService.instant('CANCLE'),
    //         this.translateService.instant('CANCLE')
    //       )
    //       .then((res) => {
    //         if (res) {
    //           this.store.sendSwo(id);
    //         }
    //       });
    //   }
    // }


    sendFax(date: string, id: string | number | any, docId: number) {
        if (date != "" && date != "1900-01-01T00:00:00") {
            if (docId == 1) {
                this.alertControllerService
                    .presentActionSheet(
                        id,
                        this.translateService.instant(_('SENDFAX')),
                        this.translateService.instant(_('DESTRUCTIVE')),
                        this.translateService.instant(_('CANCLE')),
                        this.translateService.instant(_('CANCLE'))
                    )
                    .then((res) => {
                        if (res) {
                            this.store.sendVisitNotes(id);
                        }
                    });
            } else {
                this.alertControllerService
                    .presentActionSheet(
                        id,
                        this.translateService.instant(_('SENDFAXSWO')),
                        this.translateService.instant(_('DESTRUCTIVE')),
                        this.translateService.instant(_('CANCLE')),
                        this.translateService.instant(_('CANCLE'))
                    )
                    .then((res) => {
                        if (res) {
                            this.store.sendSwo(id);
                        }
                    });
            }
        }
    }


    callAction(number: string | undefined) {
        if (number != "" && number != undefined) {
            this.alertControllerService
                .presentActionSheet(
                    0,
                    this.translateService.instant(_('CALLING')),
                    this.translateService.instant(_('DESTRUCTIVE')),
                    this.translateService.instant(_('CANCLE')),
                    this.translateService.instant(_('CONFIRM'))
                )
                .then((res) => {
                    if (res) {
                        this.reusableFunctionService.calling(number);
                    }
                });
        }
    }


    viewOrder(ship: { trackingNumber: string }) {
        const url = endpoint.trackingUrl + ship.trackingNumber;
        this.openSafariViewController(url);
    }

    async openSafariViewController(url: string) {
        await Browser.open({ url: url });
        // this.safariViewController.isAvailable()
        //   .then((available: boolean) => {
        //       if (available) {

        //         this.safariViewController.show({
        //           url: url,
        //           hidden: false,
        //           animated: false,
        //           transition: 'curl',
        //           enterReaderModeIfAvailable: true,
        //           tintColor: this.hcolor
        //         })
        //         .subscribe((result: any) => {
        //             if(result.event === 'opened') console.log('Opened');
        //             else if(result.event === 'loaded') console.log('Loaded');
        //             else if(result.event === 'closed') console.log('Closed');
        //           },
        //           (error: any) => console.error(error)
        //         );

        //       } else {
        //         // use fallback browser, example InAppBrowser
        //         const browser = this.iab.create(url);
        //         browser.close();
        //       }
        //     }
        //   );
    }

    navigateBackPage() {
        this.navCtrl.back()
    }
}
