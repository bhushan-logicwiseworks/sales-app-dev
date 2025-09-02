import { ChangeDetectorRef, Component, OnInit, effect, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ReferralOfficeDataStore } from '../store/referral-offfice.store';
import { COLORS } from 'src/app/constants/color.constants';
import { ReferralOffice } from 'src/app/interfaces/referrer-details.interface';
import { GetReferralOfficesName, ReferralOfficeName } from 'src/app/interfaces/referral-offices-list.interface';
import { getState } from '@ngrx/signals';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { businessOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()

@Component({
    selector: 'app-referral-offices',
    templateUrl: './referral-offices.page.html',
    styleUrls: ['./referral-offices.page.scss'],
    providers: [ReferralOfficeDataStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, NgIf, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, IonLabel, NgFor, IonItem, IonIcon, SearchFilterPipe]
})
export class ReferralOfficesPage implements OnInit {
    readonly store = inject(ReferralOfficeDataStore)

    animation!: string;
    headerColor!: string;
    items: any;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRAL.LIST.url
    referralOfficeList: GetReferralOfficesName = []
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public cdr: ChangeDetectorRef,
        public userService: UserService
    ) {
        effect(() => {
            const state = getState(this.store);
            this.referralOfficeList = state.referralOfficeList!;
        });
        addIcons({ businessOutline });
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
    }

    openItemDetails(obj: ReferralOfficeName) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.REFERRAL.REFERRALOFFICEDETAILS.VIEW.urlCreator({ referId: obj.referrerId }),
            {
                state: {
                    color: COLORS.VIOLET
                }
            }
        );
    }

    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }
}
