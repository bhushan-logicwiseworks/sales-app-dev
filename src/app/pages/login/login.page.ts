import {
    ChangeDetectionStrategy,
    Component,
    OnInit,
    inject,
} from '@angular/core';
import { MenuController, IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonInput, IonButton } from '@ionic/angular/standalone';
import { AuthStore } from '../store/auth.store';
import { Router } from '@angular/router';
import { AlertControllerService } from 'src/app/service/alert.service';
import { _, TranslateService, TranslatePipe } from '@ngx-translate/core';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-login',
    templateUrl: './login.page.html',
    styleUrls: ['./login.page.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IonHeader, IonToolbar, IonTitle, IonContent, FormsModule, IonLabel, IonInput, IonButton, TranslatePipe]
})
export class LoginPage implements OnInit {
    readonly store = inject(AuthStore);
    email: any;
    password: any;
    constructor(
        public menuController: MenuController,
        private translate: TranslateService,
        public alertControllerService: AlertControllerService,
        public router: Router
    ) {

        // this.initializeTranslate();
    }

    ngOnInit(): void { }

    ionViewDidEnter() {
        this.menuController.enable(false);
    }

    async login() {
        if (!this.inputIsValid()) {
            return;
        }
        await this.store.signIn(this.email, this.password).then((res) => {
            this.email = '';
            this.password = '';
        });
    }

    forgotPassword() {
        this.router.navigateByUrl(PROJECT_ROUTES.FORGOTPASSWORD);
    }

    inputIsValid(): boolean {
        if (this.email === undefined || this.email === '') {
            this.alertControllerService.ValidationAlert(
                this.translate.instant(_('LOGIN_MISSING_EMAIL_TITLE')),
                this.translate.instant(_('LOGIN_MISSING_EMAIL_ERROR'))
            );
            return false;
        }
        if (this.password === undefined || this.password === '') {
            this.alertControllerService.ValidationAlert(
                this.translate.instant(_('LOGIN_MISSING_PWD_TITLE')),
                this.translate.instant(_('LOGIN_MISSING_PWD_ERROR'))
            );
            return false;
        }
        return true;
    }
}
