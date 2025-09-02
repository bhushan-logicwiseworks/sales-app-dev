import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonListHeader, IonItem, IonIcon, IonLabel, IonNote } from '@ionic/angular/standalone';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { PatientSummaryReportStore } from '../store/active-paitent-summary-report.store';
import { PatientDetails } from 'src/app/interfaces/patient.interface';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { COLORS } from 'src/app/constants/color.constants';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { FormsModule } from '@angular/forms';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor, NgClass } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-active-patient-summary-report',
    templateUrl: './active-patient-summary-report.page.html',
    styleUrls: ['./active-patient-summary-report.page.scss'],
    providers: [PatientSummaryReportStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, NgFor, IonItem, IonIcon, IonLabel, IonNote, NgClass, SearchFilterPipe]
})
export class ActivePatientSummaryReportPage implements OnInit {
    readonly store = inject(PatientSummaryReportStore)

    animation!: string;
    headerColor!: string;
    salesrepid: any;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public apiServices: ApiServices,
        public cdr: ChangeDetectorRef,
        public userService: UserService

    ) {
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


    openPatient(pat: { id: number; }) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: pat.id }),
            {
                state: {
                    color: COLORS.PURPLE
                }
            }
        );
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }

}
