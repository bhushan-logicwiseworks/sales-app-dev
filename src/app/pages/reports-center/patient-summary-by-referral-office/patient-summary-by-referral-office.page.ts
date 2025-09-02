import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { PatientSummaryByPhysician } from 'src/app/interfaces/patient-summary-by-physician.interface';
import { PatientSummaryReportByReferralOfficeStore } from '../store/paitent-summary-by-referral-office.store';
import { getState } from '@ngrx/signals';
import { GetPatientSummaryByReferralOffice } from 'src/app/interfaces/patient-summary-by-referral-office.interface';
import { COLORS } from 'src/app/constants/color.constants';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@Component({
    selector: 'app-patient-summary-by-referral-office',
    templateUrl: './patient-summary-by-referral-office.page.html',
    styleUrls: ['./patient-summary-by-referral-office.page.scss'],
    providers: [PatientSummaryReportByReferralOfficeStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, IonList, NgFor, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote, NgClass, SearchFilterPipe]
})
export class PatientSummaryByReferralOfficePage implements OnInit {
    readonly store = inject(PatientSummaryReportByReferralOfficeStore)

    animation!: string;
    headerColor!: string;
    patients: any;
    salesrepid: any;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    patientSummaryByReferralOffice: GetPatientSummaryByReferralOffice = []

    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public cdr: ChangeDetectorRef,
        public userService: UserService
    ) {
        effect(() => {
            const state = getState(this.store);
            this.patientSummaryByReferralOffice = state.patientSummaryByReferralOffice;
            this.cdr.detectChanges();
        });
        addIcons({ personCircleOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        // this.salesrepid = this.authService.salesid;
        this.filterChange$.pipe(
            debounceTime(300),
            distinctUntilChanged(),
        ).subscribe(
            searchText => {
                this.filterTerm = searchText;
                this.cdr.detectChanges();
            }
        )

    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }


    openPatient(patient: PatientSummaryByPhysician) {
        if (patient.id) {
            this.router.navigateByUrl(
                PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: patient.id }),
                {
                    state: {
                        color: COLORS.PURPLE
                    }
                }
            );
        }
    }
    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }
}
