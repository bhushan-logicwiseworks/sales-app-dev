import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { AuthStore } from '../store/auth.store';
import { PROJECT_ROUTES } from '../../constants/routes.constants';
import { PAGES } from '../../../app/constants/subpages.constants';
import { AuthService } from 'src/app/service/auth.service';
import { UserService } from 'src/app/service/user.service';
import { AlertControllerService } from 'src/app/service/alert.service';
import { addIcons } from "ionicons";
import { logOut, arrowForwardOutline, pieChartOutline, documentsOutline, peopleOutline, businessOutline, newspaperOutline, layersOutline } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonButton, IonIcon, IonTitle, IonContent, IonList, IonListHeader, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem } from '@ionic/angular/standalone';
import { NgFor, NgClass, AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.page.html',
    styleUrls: ['./menu.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonButton, IonIcon, IonTitle, IonContent, IonList, IonListHeader, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, NgFor, NgClass, AsyncPipe, TranslatePipe]
})
export class MenuPage implements OnInit {
    readonly store = inject(AuthStore);
    announcement!: Observable<any>;
    pages = PAGES;
    animation!: string;

    constructor(
        public router: Router,
        private authService: AuthService,
        public userService: UserService,
        private alertService: AlertControllerService
    ) {
        addIcons({ logOut, arrowForwardOutline,  pieChartOutline , documentsOutline , peopleOutline , businessOutline , newspaperOutline , layersOutline});
    }

    ngOnInit() {
        this.announcement = this.authService.getAnnouncement();
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openSubmenu(menu: any) {
        this.router.navigateByUrl(PROJECT_ROUTES.SUBMENU.VIEW.urlCreator({ catId: menu.category }));
    }

    async presentLogoutAlert() {
        this.alertService.confirmAlert('Confirm Logout', 'Are you sure you want to log out?', '', 2).then((res) => {
            if (res) {
                this.store.logout();
            }
        });
    }
}
