import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon } from '@ionic/angular/standalone';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { CompanyKpisDetailsStore } from '../store/company-kpis-details.store';
import { getState } from '@ngrx/signals';
import { CompanyKPISMonthlyRecord, CompanyKPISTodayRecord } from 'src/app/interfaces/companykpis-today-record.interface';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { addIcons } from "ionicons";
import { trendingUp, trendingDown } from "ionicons/icons";
import { NgIf, CurrencyPipe, DatePipe } from '@angular/common';

@Component({
    selector: 'app-company-kpis',
    templateUrl: './company-kpis.page.html',
    styleUrls: ['./company-kpis.page.scss'],
    providers: [CompanyKpisDetailsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonIcon, NgIf, CurrencyPipe, DatePipe]
})
export class CompanyKpisPage implements OnInit {
    readonly store = inject(CompanyKpisDetailsStore);

    headerColor!: string;
    today: number = Date.now();
    time!: number;
    showPending!: false;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DASHBOARD.LIST.url


    //COLUMN 1
    cgmPatientsShippedToday!: CompanyKPISTodayRecord | null;
    cgmReferralsEnteredToday!: CompanyKPISTodayRecord | null;
    newCGMReferralsShippedToday!: CompanyKPISTodayRecord | null;
    pendingCGMPatientReferralsReconciled!: CompanyKPISTodayRecord | null;  //COLUMN 2
    cgmPatientsShippedThisMonth!: CompanyKPISMonthlyRecord | null;
    totalCGMPatientsConfirmedForShipmentThisMonth!: CompanyKPISTodayRecord | null;
    billingPerformance!: CompanyKPISMonthlyRecord | null;
    newCGMReferralsShippedThisMonth!: CompanyKPISTodayRecord | null;
    pendingCGMPatientReferralsReconciledThisMonth!: CompanyKPISTodayRecord | null;
    cgmReferralsEnteredThisMonth!: CompanyKPISTodayRecord | null;
    //COLUMN 3
    cgmTotalActivePatientsThisYear!: CompanyKPISTodayRecord | null;
    totalPendingCGMReferrals!: CompanyKPISTodayRecord | null;
    activeCMNExpiration14Days!: CompanyKPISTodayRecord | null;
    averageDaysFromReferralEntryToActiveStatus!: CompanyKPISTodayRecord | null;
    percentCGMReferralsTurnedIntoActivePatients!: CompanyKPISTodayRecord | null;
    patientsUsingAnswersReorderPortal!: CompanyKPISMonthlyRecord | null;

    item: { total: string, percentage: string } = {
        total: '',
        percentage: ''
    };

    constructor(
        public activatedRoute: ActivatedRoute,
        public navCtrl: NavController,
        public cdr: ChangeDetectorRef
    ) {

        effect(() => {
            const state = getState(this.store);
            //COLUMN 1
            this.cgmPatientsShippedToday = state.cgmPatientsShippedToday;
            this.cgmReferralsEnteredToday = state.cgmReferralsEnteredToday;
            this.newCGMReferralsShippedToday = state.newCGMReferralsShippedToday
            this.pendingCGMPatientReferralsReconciled = state.pendingCGMPatientReferralsReconciled;
            //COLUMN 2
            this.cgmPatientsShippedThisMonth = state.cgmPatientsShippedThisMonth;
            this.billingPerformance = state.billingPerformance;
            this.newCGMReferralsShippedThisMonth = state.newCGMReferralsShippedThisMonth;
            this.pendingCGMPatientReferralsReconciledThisMonth = state.pendingCGMPatientReferralsReconciledThisMonth;
            this.cgmReferralsEnteredThisMonth = state.cgmReferralsEnteredThisMonth;
            this.totalCGMPatientsConfirmedForShipmentThisMonth = state.totalCGMPatientsConfirmedForShipmentThisMonth;
            //COLUMN 3
            this.cgmTotalActivePatientsThisYear = state.cgmTotalActivePatientsThisYear;
            this.totalPendingCGMReferrals = state.totalPendingCGMReferrals;
            this.activeCMNExpiration14Days = state.activeCMNExpiration14Days;
            this.averageDaysFromReferralEntryToActiveStatus = state.averageDaysFromReferralEntryToActiveStatus;
            this.percentCGMReferralsTurnedIntoActivePatients = state.percentCGMReferralsTurnedIntoActivePatients;
            this.patientsUsingAnswersReorderPortal = state.patientsUsingAnswersReorderPortal;
            this.cdr.detectChanges();
        });
        addIcons({ trendingUp, trendingDown });
    }


    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data['color'];
    }


}
