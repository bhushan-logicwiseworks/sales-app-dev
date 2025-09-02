import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { PlatinumReferralOfficeStore } from '../store/platinum-referral-offices.store';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { UntilDestroy } from '@ngneat/until-destroy';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { ribbonOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, IonContent, IonList, IonListHeader, IonItem, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor } from '@angular/common';
import { SearchFilterPipe } from '../../../pipes/search-filter.pipe';

@UntilDestroy()
@Component({
    selector: 'app-platinum-referral-program-accounts',
    templateUrl: './platinum-referral-program-accounts.page.html',
    styleUrls: ['./platinum-referral-program-accounts.page.scss'],
    providers: [PlatinumReferralOfficeStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonSearchbar, FormsModule, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, NgFor, IonItem, IonIcon, IonLabel, SearchFilterPipe]
})
export class PlatinumReferralProgramAccountsPage implements OnInit {
    readonly store = inject(PlatinumReferralOfficeStore)

    animation!: string;
    headerColor!: string;
    // salesrepid!: string;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.LIST.url
    filterTerm: string = '';
    filterChange$ = new Subject<string>();
    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public cdr: ChangeDetectorRef,
        public userService: UserService

    ) {
        addIcons({ ribbonOutline });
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

    navigateDetailsPage(referral: any) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.REFERRALACCOUNTS.PLATINUMREFERRALACCOUNTS.VIEW.urlCreator({ referId: referral.id },),
        );
    }


    updateSearchText($event: string) {
        this.filterChange$.next($event);
    }

}
