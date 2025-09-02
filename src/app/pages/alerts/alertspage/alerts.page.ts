import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { businessOutline, arrowForward } from "ionicons/icons";
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonListHeader, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonCardSubtitle, IonIcon } from '@ionic/angular/standalone';
import { NgIf, NgClass, AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-alerts',
    templateUrl: './alerts.page.html',
    styleUrls: ['./alerts.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonListHeader, NgIf, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, NgClass, IonCardSubtitle, IonIcon, AsyncPipe]
})
export class AlertsPage implements OnInit {

    animation!: string;
    announcement!: Observable<any>;

    constructor(
        public router: Router,
        public authService: AuthService,
        public loadingService: LoadingService,
        public userService: UserService) {
        addIcons({ businessOutline, arrowForward });
    }

    ngOnInit() {
        this.announcement = this.authService.getAnnouncement()
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openAlert(item: number) {
        setTimeout(() => {
            if (item === 1) {
                this.router.navigateByUrl(PROJECT_ROUTES.REPORTS.PENDINGPATIENTS.LIST.url);
            }
            else {
                this.router.navigateByUrl(PROJECT_ROUTES.INACTIVEOFFICE.LIST.url);
            }
        }, 500);
    }

}
