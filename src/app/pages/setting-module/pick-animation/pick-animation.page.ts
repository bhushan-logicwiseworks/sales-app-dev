import { Component, OnInit } from '@angular/core';
import { ModalController, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from "ionicons";
import { filmOutline } from "ionicons/icons";
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    selector: 'app-pick-animation',
    templateUrl: './pick-animation.page.html',
    styleUrls: ['./pick-animation.page.scss'],
    imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, TranslatePipe]
})
export class PickAnimationPage implements OnInit {


    constructor(
        public modalController: ModalController) {
        addIcons({ filmOutline });
    }

    ngOnInit() {
    }


    dismiss(data: string) {
        this.modalController.dismiss({
            'result': data
        })
    }

}
