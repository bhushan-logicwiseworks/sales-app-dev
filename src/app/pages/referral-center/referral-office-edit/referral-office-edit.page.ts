import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';
import { ReferralOffice } from 'src/app/interfaces/referrer-details.interface';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { getState } from '@ngrx/signals';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ReferralOfficeDataStore } from '../store/referral-offfice.store';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'app-referral-office-edit',
    templateUrl: './referral-office-edit.page.html',
    styleUrls: ['./referral-office-edit.page.scss'],
    providers: [ReferralOfficeDataStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, NgIf, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonInput, FormsModule]
})
export class ReferralOfficeEditPage implements OnInit {
    readonly store = inject(ReferralOfficeDataStore);

    headerColor!: string;
    referId: string;
    patId!: string;
    referralDetails: ReferralOffice | null = null;
    backDefaultHref!: string
    constructor(
        public activatedRoute: ActivatedRoute,
        public router: Router,
        public alertController: AlertController,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        public userService: UserService,
        public cdr: ChangeDetectorRef,
        public navCtrl: NavController
    ) {
        effect(() => {
            const state = getState(this.store);
            this.referralDetails = state.referralOfficeDetails!;
            loadingService.hideLoader();
            this.cdr.detectChanges();
        });
        this.referId = this.activatedRoute.snapshot.params['referId'];
        this.store.loadReferralOfficeDetails(this.referId);
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.params['color']
        if (this.headerColor == undefined) {
            this.headerColor = this.activatedRoute.snapshot.data["color"]
        }
        this.referId = this.activatedRoute.snapshot.paramMap.get('referId')!;
        this.patId = this.activatedRoute.snapshot.paramMap.get('patId')!;
        this.backDefaultHref = PROJECT_ROUTES.PATIENTS.REFERRALOFFICE.VIEW.urlCreator({ referId: this.referId, patientId: this.patId })

    }

    save(referralDetails: ReferralOffice) {
        const dto: ReferralOffice = {
            referrerId: referralDetails.referrerId,
            company: referralDetails.company,
            firstName: referralDetails.firstName,
            lastName: referralDetails.lastName,
            address: referralDetails.address,
            city: referralDetails.city,
            state: referralDetails.state,
            zip: '' + referralDetails.zip + '',
            phone: '' + referralDetails.phone + '',
            fax: '' + referralDetails.fax + '',
            email: referralDetails.email,
            territory: referralDetails.territory,
            entryDate: referralDetails.entryDate,
            lastReferDate: referralDetails.lastReferDate,
            notes: referralDetails.notes,
            platinum: referralDetails.platinum,
            portalUser: referralDetails.portalUser,
        };

        this.store.updateReferralDetails(
            dto,
            this.headerColor,
            this.referId,
            this.patId
        );
    }
    navigateBackPage() {
        this.navCtrl.back()
    }

}
