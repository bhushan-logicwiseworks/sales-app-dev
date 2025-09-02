import { Component, OnInit } from '@angular/core';
import { ModalController, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from "ionicons";
import { flagOutline } from "ionicons/icons";
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-pick-language',
    templateUrl: './pick-language.page.html',
    styleUrls: ['./pick-language.page.scss'],
    imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, TranslatePipe]
})
export class PickLanguagePage implements OnInit {

    constructor(
        public modalController: ModalController) {
        addIcons({ flagOutline });
    }


    ngOnInit() {
    }


    dismiss(data: string) {
        this.modalController.dismiss({
            'result': data
        })
    }
}
