import { Injectable } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular/standalone';

@Injectable({
    providedIn: 'root'
})
export class ErrorHandlingService {

    constructor(public alertController: AlertController,
        public modalController: ModalController,
    ) { }

    async ValidationAlert(title: string, errorMsg: string) {
        const alert = await this.alertController.create({
            header: title,
            subHeader: '',
            message: errorMsg,
            buttons: ['OK']
        });
        await alert.present();
    }


    async ShowSuccess(title: string, message: string) {
        const alert = await this.alertController.create({
            header: title,
            subHeader: '',
            message: message,
            buttons: [
                {
                    text: 'Ok',
                    handler: () => {
                        this.modalController.dismiss({
                            'result': 'saved'
                        })
                    }
                }
            ]
        });
        await alert.present();
    }





}
