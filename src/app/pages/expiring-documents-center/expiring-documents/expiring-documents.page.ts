import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ExpiringDocumentsStore } from '../store/expring-documents.store';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { COLORS } from 'src/app/constants/color.constants';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonText } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor, NgIf } from '@angular/common';
import { DateFormatPipe } from '../../../pipes/dateformat.pipe';
import { ExpiringDatePipe } from '../../../pipes/expiring-date.pipe';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-expiring-documents',
    templateUrl: './expiring-documents.page.html',
    styleUrls: ['./expiring-documents.page.scss'],
    providers: [ExpiringDocumentsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, NgFor, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonText, NgIf, DateFormatPipe, ExpiringDatePipe, SearchFilterPipe]
})
export class ExpiringDocumentsPage implements OnInit {
    readonly store = inject(ExpiringDocumentsStore)

    animation!: string;
    headerColor!: string;
    patients: any;
    salesrepid: any;
    result!: any[];
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DOCUMENTS.LIST.url
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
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


    openPatient(patId: Number) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: patId }),
            {
                state: {
                    color: COLORS.MAGENTA
                }
            }
        );
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }
}
