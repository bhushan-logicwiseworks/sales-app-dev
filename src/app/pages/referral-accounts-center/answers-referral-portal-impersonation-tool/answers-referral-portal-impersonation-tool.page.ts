import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ReferralPortalImpersonateStore } from '../store/answers-referral-portal-impersonation.store';
import { AlertControllerService } from 'src/app/service/alert.service';
import { ReferralPortalImpersonate } from 'src/app/interfaces/referral-portal-impersonate.interface';
import { UserService } from 'src/app/service/user.service';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonListHeader, IonItem, IonLabel } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@Component({
    selector: 'app-answers-referral-portal-impersonation-tool',
    templateUrl: './answers-referral-portal-impersonation-tool.page.html',
    styleUrls: ['./answers-referral-portal-impersonation-tool.page.scss'],
    providers: [ReferralPortalImpersonateStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, IonList, IonListHeader, NgFor, IonItem, IonLabel, SearchFilterPipe]
})
export class AnswersReferralPortalImpersonationToolPage implements OnInit {
    readonly store = inject(ReferralPortalImpersonateStore)

    animation!: string;
    headerColor!: string;
    salesrepid!: string;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.LIST.url
    filterTerm!: string;

    constructor(
        public activatedRoute: ActivatedRoute,
        public alertControllerService: AlertControllerService,
        public cdf: ChangeDetectorRef,
        public userService: UserService
    ) { }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        // this.salesrepid = this.authService.salesid;
        this.cdf.detectChanges()
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    async impersonateConfirm(referral: ReferralPortalImpersonate) {
        this.alertControllerService.confirmAlert('IMPERSONATE', 'By clicking Confirm below, you will be impersonating this company', referral.company, 2).then((res) => {
            if (res) {
                this.store.saveImpersonate(referral)
            }
        });
    }

}
