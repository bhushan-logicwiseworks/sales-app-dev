import { Component, OnInit } from '@angular/core';
import { Platform, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { addIcons } from "ionicons";
import { starOutline } from "ionicons/icons";

@Component({
    selector: 'app-favorites',
    templateUrl: './favorites.page.html',
    styleUrls: ['./favorites.page.scss'],
    imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, TranslatePipe]
})
export class FavoritesPage implements OnInit {
    constructor(public translate: TranslateService) {
        addIcons({ starOutline });
    }

    ngOnInit() { }

}
