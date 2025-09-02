import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { DailyCummulativeReferralReportStore } from '../store/daily-cummulative-referral-report.store';
import { COLORS } from 'src/app/constants/color.constants';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { checkmarkCircleOutline, closeCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonText, IonIcon } from '@ionic/angular/standalone';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor, NgIf } from '@angular/common';
import { DateFormatPipe } from '../../../pipes/dateformat.pipe';

@Component({
    selector: 'app-daily-cummulative-referral-report',
    templateUrl: './daily-cummulative-referral-report.page.html',
    styleUrls: ['./daily-cummulative-referral-report.page.scss'],
    providers: [DailyCummulativeReferralReportStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, NgFor, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonText, NgIf, IonIcon, DateFormatPipe]
})
export class DailyCummulativeReferralReportPage implements OnInit {
    readonly store = inject(DailyCummulativeReferralReportStore)

    animation!: string;
    headerColor!: string;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    salesrepid: any;

    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public apiServices: ApiServices,
        public userService: UserService
    ) {
        addIcons({ checkmarkCircleOutline, closeCircleOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        // this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openPatient(pat: { id: string; }) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: pat.id }),
            {
                state: {
                    color: COLORS.PURPLE
                }
            }
        );
    }
}
