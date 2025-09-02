import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { PatientSummaryReportByPhysicianStore } from '../store/paitent-summary-by-physician.store';
import { getState } from '@ngrx/signals';
import { GetPatientSummaryByPhysicians, PatientSummaryByPhysician } from 'src/app/interfaces/patient-summary-by-physician.interface';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { COLORS } from 'src/app/constants/color.constants';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-patient-summary-by-physician',
    templateUrl: './patient-summary-by-physician.page.html',
    styleUrls: ['./patient-summary-by-physician.page.scss'],
    providers: [PatientSummaryReportByPhysicianStore],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, IonList, NgFor, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote, NgClass, SearchFilterPipe]
})
export class PatientSummaryByPhysicianPage implements OnInit {
    readonly store = inject(PatientSummaryReportByPhysicianStore)


    animation!: string;
    headerColor!: string;
    patients: any;
    salesrepid: any;
    patientSummaryList: GetPatientSummaryByPhysicians = []
    filteredPatients: any;
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url

    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        private cdr: ChangeDetectorRef,
        public userService: UserService
    ) {
        effect(() => {
            const state = getState(this.store);
            this.patientSummaryList = state.patientSummaryByPhysician;
            this.cdr.detectChanges();
        });
        addIcons({ personCircleOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"];
        this.filterChange$.pipe(
            debounceTime(300),
            distinctUntilChanged(),
        ).subscribe(
            searchText => {
                this.filterTerm = searchText;
                this.cdr.detectChanges();
            }
        )
        // this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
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
}
