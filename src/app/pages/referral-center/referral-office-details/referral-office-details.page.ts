import { Component, OnInit, effect, inject } from '@angular/core';
import {
    Router,
    ActivatedRoute,
} from '@angular/router';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonText, IonIcon, IonTextarea } from '@ionic/angular/standalone';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { getState } from '@ngrx/signals';
import { ReferralOffice } from 'src/app/interfaces/referrer-details.interface';
import { ReusableFunctionService } from 'src/app/service/reusable-functions.service';
import { ReferralOfficeDataStore } from '../store/referral-offfice.store';
import { AlertControllerService } from 'src/app/service/alert.service';
import { _, TranslateService } from '@ngx-translate/core';
import { addIcons } from "ionicons";
import { callOutline, mailOutline } from "ionicons/icons";
import { NgIf } from '@angular/common';
import { GlobalIonChipPatientCategoryPage } from '../../global-ion-chip-patient-category/global-ion-chip-patient-category.page';
import { DateFormatPipe } from '../../../pipes/dateformat.pipe';
import { PhoneNumberPipe } from '../../../pipes/phonenumber.pipe';

@Component({
    selector: 'app-referral-office-details',
    templateUrl: './referral-office-details.page.html',
    styleUrls: ['./referral-office-details.page.scss'],
    providers: [ReferralOfficeDataStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, NgIf, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonText, IonIcon, GlobalIonChipPatientCategoryPage, IonTextarea, DateFormatPipe, PhoneNumberPipe]
})
export class ReferralOfficeDetailsPage implements OnInit {
    readonly store = inject(ReferralOfficeDataStore);

    headerColor!: string;
    referId!: string;
    patId!: string;
    backDefaultHref!: string;
    referralOffice: ReferralOffice | null = null;
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        public userService: UserService,
        public reusableFunctionService: ReusableFunctionService,
        public navCtrl: NavController,
        public alertControllerService: AlertControllerService,
        public translateService: TranslateService
    ) {
        effect(() => {
            const state = getState(this.store);
            this.referralOffice = state.referralOfficeDetails!;
        });
        addIcons({ callOutline, mailOutline });
    }

    ngOnInit() {

        this.referId = this.activatedRoute.snapshot.paramMap.get('referId')!;
        this.patId = this.activatedRoute.snapshot.paramMap.get('patId')!;

        this.headerColor = this.activatedRoute.snapshot.params['color']
        const colorFromState = this.router.getCurrentNavigation()!.extras?.state?.['color'];
        if (colorFromState) {
            this.headerColor = colorFromState;
        }
        this.store.loadReferralOfficeDetails(this.referId);
    }


    edit() {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.EDITREFERRALOFFICEDETAILS.VIEW.urlCreator({ referId: this.referId, patientId: this.patId, headerColor: this.headerColor })
        );
    }

    callAction(number: string) {
        if (number != "") {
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

    emailAction(emailAddress: string) {
        if (emailAddress != "") {
            this.alertControllerService
                .presentActionSheet(
                    0,
                    this.translateService.instant(_('SENDZEMAIL')),
                    this.translateService.instant(_('DESTRUCTIVE')),
                    this.translateService.instant(_('CANCLE')),
                    this.translateService.instant(_('CANCLE'))
                )
                .then((res) => {
                    if (res) {
                        this.reusableFunctionService.email(emailAddress, "", "");
                    }
                });
        }
    }

    navigateBackPage() {
        this.navCtrl.back()
    }

}
