import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/service/user.service';
import { addIcons } from "ionicons";
import { albumsOutline, megaphoneOutline, starOutline, settingsOutline } from "ionicons/icons";
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-tabs',
    templateUrl: './tabs.page.html',
    styleUrls: ['./tabs.page.scss'],
    imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, TranslatePipe]
})
export class TabsPage implements OnInit {
    animation!: string;

    constructor(
        public userService: UserService,
    ) {
        addIcons({ albumsOutline, megaphoneOutline, starOutline, settingsOutline });
    }

    ngOnInit() { }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }
}
