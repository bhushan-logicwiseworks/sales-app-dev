import { Injectable } from '@angular/core';
import {
    ActionSheetController,
    AlertController,
    ModalController,
    ToastController,
} from '@ionic/angular/standalone';
import { PatientDetails } from '../interfaces/patient.interface';

@Injectable({
    providedIn: 'root',
})
export class AlertControllerService {
    constructor(
        public alertController: AlertController,
        public modalController: ModalController,
        public actionSheetController: ActionSheetController,
        public toastController: ToastController
    ) { }

    async ValidationAlert(title: string, errorMsg: string) {
        const alert = await this.alertController.create({
            header: title,
            subHeader: '',
            message: errorMsg,
            buttons: ['OK'],
        });
        await alert.present();
    }

    async openModel(
        patientId: any,
        color: string,
        source: any,
        componentName: any
    ) {
        const modal = await this.modalController.create({
            component: componentName,
            componentProps: {
                patId: patientId,
                headerColor: color,
                source: source,
            },
        });
        await modal.present();
        const { data } = await modal.onDidDismiss();
        return data
    }

    async openDocModal(docid: number, color: string, componentName: any) {
        const modal = await this.modalController.create({
            component: componentName,
            componentProps: {
                docId: docid,
                headerColor: color,
            },
        });
        return await modal.present();
    }

    async presentActionSheet(
        id: number,
        title: string,
        buttonRole: string,
        buttontext: string,
        buttonAction: string
    ) {
        return new Promise<boolean>(async (resolve) => {
            const actionSheet = await this.actionSheetController.create({
                header: 'Actions',
                cssClass: 'my-custom-class',
                buttons: [
                    {
                        text: title,
                        role: buttonRole,
                        handler: () => {
                            resolve(true);
                        },
                    },
                    {
                        text: buttontext,
                        role: buttonAction,
                        handler: () => {
                            resolve(false);
                        },
                    },
                ],
            });

            await actionSheet.present();
        });
    }

    async presentToast(msg: string) {
        const toast = await this.toastController.create({
            message: msg,
            color: 'danger',
            duration: 2500,
            position: 'top',
        });
        toast.present();
    }

    // async presentAlertConfirm(pat: PatientDetails) {
    //   return new Promise<boolean>(async (resolve) => {
    //     const alert = await this.alertController.create({
    //       header: 'Please Confirm',
    //       subHeader: 'Generate Report for ' + pat.lastname + ', ' + pat.firstname,
    //       message:
    //         'By clicking Send Report below, you are agreeing to the Acentus Patient Summary Report TERMS OF USE',
    //       buttons: [
    //         {
    //           text: 'Cancel',
    //           role: 'cancel',
    //           cssClass: 'secondary',
    //           handler: (blah) => {},
    //         },
    //         {
    //           text: 'Send Report',
    //           handler: () => {
    //             resolve(true);
    //           },
    //         },
    //       ],
    //     });

    //     await alert.present();
    //   });
    // }


    async confirmAlert(header: string, errorMsg: string, subHeader: string, button: number) {
        return new Promise<boolean>(async (resolve) => {
            const alert = await this.alertController.create({
                header: header,
                subHeader: subHeader == undefined ? '' : subHeader,
                message: errorMsg,
                buttons: button == 1 ? ['OK'] : [
                    {
                        text: 'Cancel',
                        role: 'cancel',
                        cssClass: 'secondary',
                        handler: (blah) => {
                            resolve(false);
                        }
                    }, {
                        text: 'Confirm',
                        handler: () => {
                            resolve(true);
                        }
                    }
                ],
            });
            await alert.present();
        });
    }
}
