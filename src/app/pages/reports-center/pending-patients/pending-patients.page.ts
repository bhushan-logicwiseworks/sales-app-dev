import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ApiServices } from 'src/app/service/api.services';
import { PendingPatientsStore } from '../store/pending-paitents.store';
import { COLORS } from 'src/app/constants/color.constants';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { personCircleOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-pending-patients',
    templateUrl: './pending-patients.page.html',
    styleUrls: ['./pending-patients.page.scss'],
    providers: [PendingPatientsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, NgIf, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, NgFor, IonItemGroup, IonItemDivider, IonLabel, IonItem, IonIcon, IonNote, NgClass, SearchFilterPipe]
})
export class PendingPatientsPage implements OnInit {
    readonly store = inject(PendingPatientsStore)
    animation!: string;
    headerColor!: string;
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
        this.cdr.detectChanges();

    }

    openPatient(id: number) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: id }),
            {
                state: {
                    color: COLORS.RED
                }
            }
        );
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }
}
