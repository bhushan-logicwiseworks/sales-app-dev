import {
    Component,
    OnInit,
    inject,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ApiServices } from 'src/app/service/api.services';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { InActiveOfficesDataStore } from '../../patient-center/store/inactive-offices.store';
import { InactiveOfficesDisplay } from 'src/app/interfaces/inactiveOffices.interface';
import { addIcons } from "ionicons";
import { businessOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll } from '@angular/cdk/scrolling';
import { NgFor } from '@angular/common';

@UntilDestroy()
@Component({
    selector: 'app-inactiveoffice',
    templateUrl: './inactive-office.page.html',
    styleUrls: ['./inactive-office.page.scss'],
    providers: [InActiveOfficesDataStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, IonList, IonListHeader, IonLabel, NgFor, IonItem, IonIcon, IonNote]
})
export class InactiveofficePage implements OnInit {
    readonly store = inject(InActiveOfficesDataStore);
    animation!: string;
    color!: string;
    url!: string;
    salesrepid: any;
    backDefaultHref = PROJECT_ROUTES.TABS

    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public authService: AuthService,
        public loadingService: LoadingService,
        public userService: UserService,
        public apiServices: ApiServices
    ) {
        addIcons({ businessOutline });
    }

    async ngOnInit() {
        this.color = PROJECT_ROUTES.PATIENTS.VIEW.config.color
        // this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openItemDetails(item: InactiveOfficesDisplay) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.INACTIVEOFFICE.VIEW.urlCreator({ officeId: item.id })
        );
    }
}
