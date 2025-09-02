import { Component, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { UserService } from './service/user.service';
import { AuthService } from './service/auth.service';
import { Storage } from '@ionic/storage-angular';
import { SplashScreen } from '@capacitor/splash-screen';
import { Router } from '@angular/router';
import { Auth, signOut } from '@angular/fire/auth';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss'],
    imports: [IonApp, IonRouterOutlet]
})
export class AppComponent {
  animation!: string;
  private inactivityTimer: any;
  private readonly timeoutDuration = 15 * 60 * 1000; // 15 minutes

  constructor(
    private translateService: TranslateService,
    public userService: UserService,
    private storage: Storage,
    private authService: AuthService,
    private router: Router,
    private firebaseAuth: Auth
  ) {
    this.translateService.setDefaultLang('en');
    const language = localStorage.getItem('language');
    if (language === null || language === '') {
      this.translateService.use('en');
    } else {
      this.translateService.use(language);
      this.userService.useLanguage(language);
    }
  }

  ngOnInit() {
    this.initializeApp();
    this.startInactivityTimer(); // Start inactivity timer on app load

    if (this.authService.accessToken !== '') {
      this.storage
        .get('bioMatrixToggle')
        .then((value: boolean) => {
          if (value) {
            this.authenticateByFingerPrint();
          }
        })
        .catch((error) => console.error('Error loading toggle value', error));
    }
  }

  async initializeApp() {
    await SplashScreen.hide();
  }

  ionViewWillEnter() {
    this.animation = this.userService.getAnimation();
  }

  authenticateByFingerPrint() {
    // Implement your fingerprint auth here
  }

  // === Listen to mobile + desktop events ===
  @HostListener('document:touchstart', ['$event'])
  @HostListener('document:touchmove', ['$event'])
  @HostListener('document:touchend', ['$event'])
  @HostListener('document:click', ['$event'])
  @HostListener('document:keydown', ['$event'])
  @HostListener('document:scroll', ['$event'])
  resetInactivityTimer() {
    this.startInactivityTimer();
  }

  private startInactivityTimer() {
    if (this.inactivityTimer) {
      clearTimeout(this.inactivityTimer);
    }

    this.inactivityTimer = setTimeout(async () => {
      console.log('User inactive: Logging out');
    //   alert('You were inactive. Logging out.');

      try {
        await signOut(this.firebaseAuth);
        await this.storage.clear();
        this.router.navigate(['/login']);
      } catch (error) {
        console.error('Auto-logout error:', error);
      }
    }, this.timeoutDuration);
  }
}
