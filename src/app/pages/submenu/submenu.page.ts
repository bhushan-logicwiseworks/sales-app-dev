import { Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Platform, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonCard, IonCardContent, IonItem, IonIcon, IonText } from '@ionic/angular/standalone';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { SUBPAGES } from '../../../app/constants/subpages.constants';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { addIcons } from "ionicons";
import { arrowForwardOutline, businessOutline, cameraOutline, cloudUpload, personCircleOutline, pieChart, ribbonOutline } from "ionicons/icons";
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-submenu',
    templateUrl: './submenu.page.html',
    styleUrls: ['./submenu.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonListHeader, IonCard, NgClass, IonCardContent, IonItem, IonIcon, IonText, TranslatePipe]
})
export class SubmenuPage implements OnInit {

    title!: string;
    animation!: string;
    category?: string;
    headerColor!: string;
    defaultHref!: string
    pages!: any[];

    constructor(
        public router: Router,
        public activatedRoute: ActivatedRoute,
        public translate: TranslateService,
        // public emailComposer: EmailComposer,
        // public iab: InAppBrowser,
        // public safariViewController: SafariViewController,
        public platform: Platform,
        public authService: AuthService,
        public loadingService: LoadingService,
        public userService: UserService,
    ) {
        addIcons({ arrowForwardOutline , pieChart , cloudUpload , businessOutline, ribbonOutline , personCircleOutline , cameraOutline });
    }

    ngOnInit() {
        this.category = this.activatedRoute.snapshot.paramMap.get('catId')!;
        this.headerColor = this.userService.getMenuColor(this.category);
        this.title = this.userService.getSubmenuTitle();
        const categoryFilter = (subPage: any) =>
            subPage.category.includes(this.category);
        const filteredSubPages = SUBPAGES.filter(categoryFilter);
        this.pages = filteredSubPages;
        this.loadingService.hideLoader();
        this.defaultHref = PROJECT_ROUTES.TABS
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openPage(menu: string) {
        this.userService.doPage(menu)
    }

    menuRoute() {
        this.platform.ready().then(() => {
            this.router.navigate([PROJECT_ROUTES.TABS]);
        });
    }

    openSafariViewController(url: any) {
        // this.safariViewController.isAvailable()
        //   .then((available: boolean) => {
        //       if (available) {
        //         this.safariViewController.show({
        //           url: url,
        //           hidden: false,
        //           animated: false,
        //           transition: 'curl',
        //           enterReaderModeIfAvailable: true,
        //           tintColor: this.hcolor
        //         })
        //         .subscribe((result: any) => {
        //             if(result.event === 'opened')  log('Opened');
        //             else if(result.event === 'loaded') console.log('Loaded');
        //             else if(result.event === 'closed') console.log('Closed');
        //           },
        //           (error: any) => console.error(error)
        //         );
        //       } else {
        //         // use fallback browser, example InAppBrowser
        //         const browser = this.iab.create(url);
        //         browser.close();
        //       }
        //     }
        //   );
    }
}
