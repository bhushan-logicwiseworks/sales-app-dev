import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { PatientsDataStore } from '../store/patients.store';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonItem, IonIcon, IonLabel, IonNote } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor, NgClass } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-patients',
    templateUrl: './patients.page.html',
    styleUrls: ['./patients.page.scss'],
    providers: [PatientsDataStore],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, NgFor, IonItem, IonIcon, IonLabel, IonNote, NgClass, SearchFilterPipe]
})
export class PatientsPage implements OnInit {
    readonly store = inject(PatientsDataStore);
    animation!: string;
    headerColor!: string;
    salesrepid!: string;
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.PATIENTS.LIST.url
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public authService: AuthService,
        public loadingService: LoadingService,
        public apiServices: ApiServices,
        private cdr: ChangeDetectorRef,
        public userService: UserService

    ) {
        addIcons({ personCircleOutline });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"];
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

    openPatient(patientObj: { id: string }) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: patientObj.id })
        );
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }

}
