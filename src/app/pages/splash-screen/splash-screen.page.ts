import { Component, OnInit } from '@angular/core';
import Swiper from 'swiper';
import { MenuController, Platform, IonHeader, IonToolbar, IonButtons, IonButton, IonContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { SplashScreen } from '@capacitor/splash-screen';
import { NgFor } from '@angular/common';

export interface Slide {
    title: string;
    description: string;
    icon: string;
    slideClass: string;
    titleClass: string;
    image: string;
}
@Component({
    selector: 'app-splash-screen',
    templateUrl: './splash-screen.page.html',
    styleUrls: ['./splash-screen.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonButton, IonContent, NgFor, TranslatePipe]
})
export class SplashScreenPage implements OnInit {

    showSkip = true;
    slideData: Slide[];
    values: any;
    swiper!: Swiper;

    constructor(
        public router: Router,
        public menuController: MenuController,
        private platform: Platform,
        private translate: TranslateService
    ) {
        this.slideData = [
            {
                title: "TUTORIAL_SLIDE1_TITLE",
                description: "TUTORIAL_SLIDE1_DESCRIPTION",
                icon: '',
                slideClass: 'slide1',
                titleClass: 'slide-title app-title',
                image: 'ma_logo_simple.svg',
            }
        ];
    }

    ngAfterViewInit(): void {
        this.initializeApp();
        this.initSwiper();
    }
    async initializeApp() {
        await SplashScreen.hide();
    }
    ngOnInit(): void {
        this.menuController.enable(false);
    }

    startApp() {
        this.router.navigateByUrl(PROJECT_ROUTES.LOGIN);
    }

    initSwiper() {
        this.swiper = new Swiper('.swiper-container', {
            pagination: {
                el: '.swiper-pagination',
            },
            on: {
                slideChange: () => {
                    this.onSlideChangeStart();
                }
            }
        });
    }

    onSlideChangeStart() {
        this.showSkip = !this.swiper.isEnd;
    }

}
