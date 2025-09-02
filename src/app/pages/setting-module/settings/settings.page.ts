import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Platform, AlertController, ModalController, MenuController, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote } from '@ionic/angular/standalone';
import { _, TranslateService, TranslatePipe } from '@ngx-translate/core';
import { AuthService } from 'src/app/service/auth.service';
import { LoadingService } from 'src/app/service/loading.service';
import { UserService } from 'src/app/service/user.service';
import { PickAnimationPage } from '../pick-animation/pick-animation.page';
import { PickLanguagePage } from '../pick-language/pick-language.page';
import { ReusableFunctionService } from 'src/app/service/reusable-functions.service';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { App } from '@capacitor/app';
import { AlertControllerService } from 'src/app/service/alert.service';
import { addIcons } from "ionicons";
import { fingerPrintOutline, flagOutline, filmOutline, helpOutline, bugOutline, bulbOutline, helpCircleOutline } from "ionicons/icons";

@Component({
    selector: 'app-settings',
    templateUrl: './settings.page.html',
    styleUrls: ['./settings.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonNote, TranslatePipe]
})
export class SettingsPage implements OnInit {


    keepmesignedinenabled: boolean = false;
    language!: string;
    animation!: string;
    values: any;
    versionName: string = ""
    // ssObject: SecureStorageObject;

    public user = {};

    constructor(
        public router: Router,
        public platform: Platform,
        public alertController: AlertController,
        public modalController: ModalController,
        public menuController: MenuController,
        // public emailComposer: EmailComposer,
        // public secureStorage: SecureStorage,
        public translate: TranslateService,
        public authService: AuthService,
        public userService: UserService,
        public reusableFunctionService: ReusableFunctionService,
        public alertControllerService: AlertControllerService,
        public translateService: TranslateService,
        public loadingService: LoadingService) {
        this.translate.get([
            "PLEASE_CONFIRM",
            "CANCEL_TITLE",
            "SETTINGS_RESET_MSG",
            "DONE_TITLE",
            "SETTINGS_RESET_DONE",
            "RESET"
        ])
            .subscribe((values) => {
                this.values = values;
            });

        // get language
        this.language = localStorage.getItem('language')!;
        // get animation
        this.animation = localStorage.getItem('animation')!;
        addIcons({ fingerPrintOutline, flagOutline, filmOutline, helpOutline, bugOutline, bulbOutline, helpCircleOutline });

    }
    ngOnInit(): void {
        this.menuController.enable(true);
        App.getInfo().then(res => {
            this.versionName = res.version
        })

    }

    openTouchID() {
        this.router.navigateByUrl(PROJECT_ROUTES.TAB + PROJECT_ROUTES.SETTING.LIST.url + PROJECT_ROUTES.SETTING.BIOMETRIC.LIST.url);
    }


    async languagePicker() {
        const modal = await this.modalController.create({
            component: PickLanguagePage
        });
        await modal.present();
        const { data } = await modal.onDidDismiss();
        if (data.result) {
            this.language = data.result;
            this.translate.use(this.language);
            this.userService.useLanguage(this.language);
        }
    }

    async animationPicker() {
        const modal = await this.modalController.create({
            component: PickAnimationPage
        });
        await modal.present();
        const { data } = await modal.onDidDismiss();
        if (data.result) {
            this.animation = data.result;
            this.userService.useAnimation(data.result);
        }
    }


    misMiscellaneousEmailAction(name: string) {
        if (name != "") {
            this.alertControllerService
                .presentActionSheet(
                    0,
                    this.translateService.instant(_('SENDZEMAIL')),
                    this.translateService.instant(_('DESTRUCTIVE')),
                    this.translateService.instant(_('CANCLE')),
                    this.translateService.instant(_('CANCLE'))
                )
                .then((res) => {
                    if (res) {
                        if (name == "bug") {
                            this.reusableFunctionService.email('appsupport@acentus365.com', "", "");
                        } else if (name == "feature") {
                            this.reusableFunctionService.email('appsupport@acentus365.com', 'Suggesting a Feature', 'I want to suggest a feature for AcentusReps app...')
                        } else if (name == "support") {
                            this.reusableFunctionService.email('appsupport@acentus365.com', 'I need support', 'I have a problem with AcentusReps and I need support...')
                        }

                    }
                });
        }
    }


}
