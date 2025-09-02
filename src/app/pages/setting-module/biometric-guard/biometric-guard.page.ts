import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { Storage } from '@ionic/storage-angular';
import { addIcons } from "ionicons";
import { fingerPrintOutline } from "ionicons/icons";
import { IonRouterLink, IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonList, IonListHeader, IonItem, IonIcon, IonLabel, IonToggle } from "@ionic/angular/standalone";
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-biometric-guard',
    templateUrl: './biometric-guard.page.html',
    styleUrls: ['./biometric-guard.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonButton, RouterLink, IonTitle, IonContent, IonList, IonListHeader, IonItem, IonIcon, IonLabel, IonToggle, FormsModule, TranslatePipe]
})
export class BiometricGuardPage implements OnInit {
    email: string = '';
    pwd: string = '';
    touchIdEnabled: boolean = false;
    lockIcon!: string;
    showPwd: boolean = false;
    available: any;
    constructor(public router: Router, private storage: Storage) {
        addIcons({ fingerPrintOutline });
    }

    ngOnInit() {
        this.storage
            .get('bioMatrixToggle')
            .then((value: boolean) => {
                if (value !== null) {
                    this.touchIdEnabled = value;
                }
            })
            .catch((error) => console.error('Error loading toggle value', error));
    }

    save() {
        if (this.touchIdEnabled == true) {
            this.storage
                .set('bioMatrixToggle', this.touchIdEnabled)
                .catch((error) => console.error('Error saving toggle value', error));
            this.goBack();
        } else {
            this.storage
                .set('bioMatrixToggle', this.touchIdEnabled)
                .catch((error) => console.error('Error saving toggle value', error));
            this.goBack();
        }
    }

    goBack() {
        this.router.navigateByUrl(
            PROJECT_ROUTES.TAB + PROJECT_ROUTES.SETTING.LIST.url
        );
    }
}
