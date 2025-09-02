import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular/standalone';

@Injectable({
    providedIn: 'root'
})
export class LoadingService {

    loader: HTMLIonLoadingElement | null = null;
    isLoading = false;

    constructor(public loadingController: LoadingController) { }


    async createLoading() {
        this.loader = await this.loadingController.create({
            message: 'Please wait...'
        });
    }

    async showLoader() {
        // console.log('show loader');
        await this.createLoading()
        await this.loader?.present();
    }

    async hideLoader() {
        if (this.loader) {
            // console.log('hide loader');
            await this.loader.dismiss();
        }
    }

}
