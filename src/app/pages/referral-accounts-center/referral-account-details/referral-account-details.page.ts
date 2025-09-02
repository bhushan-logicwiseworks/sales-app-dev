import {
    Component,
    OnInit,
    inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { ReusableFunctionService } from 'src/app/service/reusable-functions.service';
import { ReferralAccountDetailsStore } from '../store/referral-account-details.store';
import { _, TranslateService } from '@ngx-translate/core';
import { AlertControllerService } from 'src/app/service/alert.service';
import { addIcons } from "ionicons";
import { callOutline, mailOutline } from "ionicons/icons";
import { NgIf } from '@angular/common';
import { DateFormatPipe } from '../../../pipes/dateformat.pipe';
import { PhoneNumberPipe } from '../../../pipes/phonenumber.pipe';

@Component({
    selector: 'app-referral-account-details',
    templateUrl: './referral-account-details.page.html',
    styleUrls: ['./referral-account-details.page.scss'],
    providers: [ReferralAccountDetailsStore],
    imports: [NgIf, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote, DateFormatPipe, PhoneNumberPipe]
})
export class ReferralAccountDetailsPage implements OnInit {
    readonly store = inject(ReferralAccountDetailsStore);
    headerColor!: string;
    refId!: string;
    constructor(
        private activatedRoute: ActivatedRoute,
        private navCtrl: NavController,
        private reusableFunctionService: ReusableFunctionService,
        public alertControllerService: AlertControllerService,
        public translateService: TranslateService
    ) {
        addIcons({ callOutline, mailOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data['color'];
        this.refId = this.activatedRoute.snapshot.paramMap.get('referId')!;
        this.getData();
    }

    getData(): void {
        this.store.loadPlatinumReferralDetails(this.refId);
    }

    callAction(number: string | undefined) {
        if (number != '') {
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

    navigateBackPage(): void {
        this.navCtrl.back();
    }
}
