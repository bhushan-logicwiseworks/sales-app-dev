import { Injectable, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { Config } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
import { PROJECT_ROUTES } from '../constants/routes.constants';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    animation!: string;
    keepmesignedin: boolean = false;
    currentLang!: string;
    isTouchidEnabled: boolean = false;
    inactiveOffice: any;
    submenuTitle!: string;
    referralOffice!: string;
    announcement: string = ''
    source: any;
    private storage: Storage | null = null;

    constructor(
        public config: Config,
        public _storage: Storage,
        public router: Router,
        public translate: TranslateService) {
        this.initStorage();
    }

    async initStorage() {
        const storage = await this._storage.create();
        this.storage = storage;
    }

    // getLanguage() {
    //   return localStorage.getItem('language').then((val: string) => {
    //     this.currentLang = val;
    //     return this.currentLang;
    //   });
    // }
    getLanguage() {
        const val = localStorage.getItem('language');
        if (val !== null) {
            this.currentLang = val;
        }
        return this.currentLang;
    }

    getAnimation() {
        const val = localStorage.getItem('animation');
        if (val !== null) {
            this.animation = val;
        }
        return this.animation;
    }



    // getAnimation() {
    //   return this.storage?.get('animation').then((val:string) => {
    //     if (val != null) {
    //       this.animation = val;
    //     }
    //     return this.animation;
    //   });
    // }

    getKeepmesignedin() {
        return this.storage?.get('keepmesignedin').then((val: boolean) => {
            this.keepmesignedin = val;
            return this.keepmesignedin;
        });
    }

    // add event
    public onLangChanged: EventEmitter<string> = new EventEmitter<string>();

    useLanguage(lang: string): void {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        this.onLangChanged.emit(lang);
    }

    useKeepmesignedin(keep: boolean): void {
        this.keepmesignedin = keep;
        this.storage?.set('keepmesignedin', keep);
    }

    useAnimation(animation: string): void {
        this.animation = animation;
        localStorage.setItem('animation', animation);
    }

    refreshConfig() {
        /* this.translate.get(["BACK_BUTTON"]).subscribe((values) => {
          this.config.set('backButtonText', values.BACK_BUTTON);
        }); */
    }

    // getInactiveOffice() {
    //   return this.inactiveOffice;
    // }

    // setInactiveOffice(menu: any) {
    //   this.inactiveOffice = menu;
    // }

    getNoteSource() {
        return this.source;
    }

    setNoteSource(src: any) {
        this.source = src;
    }

    getMenuColor(category: any) {
        // dynamic background color
        var headerColor: string;
        //console.log(category);
        switch (category) {
            case 'dashboard': {
                headerColor = 'orange';
                this.submenuTitle = 'Company Dashboard';
                break;
            }
            case 'reports': {
                headerColor = 'purple';
                this.submenuTitle = 'Reports';
                break;
            }
            case 'accounts': {
                headerColor = 'green';
                this.submenuTitle = 'Accounts';
                break;
            }
            case 'patients': {
                headerColor = 'blue';
                this.submenuTitle = 'Patient Center';
                break;
            }
            case 'referral': {
                headerColor = 'violet';
                this.submenuTitle = 'Referral Center';
                break;
            }
            case 'utilities': {
                headerColor = 'yellow';
                this.submenuTitle = 'Utilities';
                break;
            }
            case 'docs': {
                headerColor = 'magenta';
                this.submenuTitle = 'Expiring Documents';
                break;
            }
            default: {
                headerColor = 'primary';
                break;
            }
        }
        return headerColor;
    }


    doPage(menu: any) {
        switch (menu.page) {
            case 'referralsbymonth': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DASHBOARD.LIST.url + PROJECT_ROUTES.DASHBOARD.REFERRALBYMONTHCGM.LIST.url
                );
                break;
            }
            case 'companykpis': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DASHBOARD.LIST.url + PROJECT_ROUTES.DASHBOARD.COMPANYKPIS.LIST.url
                );
                break;
            }
            case 'pendingpatients': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.PENDINGPATIENTS.LIST.url
                );
                break;
            }
            case 'activecgmpatientsbyrep': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.ACTIVECGMPATIENTSBYREP.LIST.url
                );
                break;
            }
            case 'dailycummulativereport': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.DAILYCUMMULATIVEREPORT.LIST.url
                );
                break;
            }
            case 'fieldsalescommissionreport': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.FIELDSALESCOMMISSIONREPORT.LIST.url
                );
                break;
            }
            case 'patientsummary': {
                this.router.navigateByUrl(PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.ACTIVEPATIENTSUMMARYREPORT.LIST.url)
                break;
            }
            case 'patientsummarynotactive': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.NOTACTIVEPATIENTSUMMARYREPORT.LIST.url
                );
                break;
            }
            case 'patientsummarybyphysician': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.PATIENTSUMMARYBYPHYSICIAN.LIST.url
                );
                break;
            }
            case 'patientsummarybycompany': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.PATIENTSUMMARYBYCOMPANY.LIST.url
                );
                break;
            }
            case 'clinicalreferraloffices': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.CLINICCALREFERRALOFFICES.LIST.url
                );
                break;
            }
            case 'platinumreferrals': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.PLATINUMREFERRALACCOUNTS.LIST.url
                );
                break;
            }
            case 'referralportalaccounts': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.LIST.url + PROJECT_ROUTES.REFERRALACCOUNTS.REFERRALIMPERSONATE.LIST.url
                );
                break;
            }
            case 'scanner': {
                this.router.navigateByUrl(PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.UTILITIES.LIST.url + PROJECT_ROUTES.UTILITIES.SCANNERDOC.LIST.url);
                break;
            }
            case 'patientpistatusreport': {
                this.router.navigateByUrl(
                    PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url + PROJECT_ROUTES.REPORTS.PATIENTPISTUTSREPORT.LIST.url
                );
                break;
            }
            case 'patients': {
                this.router.navigateByUrl(PROJECT_ROUTES.PATIENTS.LIST.url);
                break;
            }
            case 'referraloffice': {
                this.router.navigateByUrl(PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REFERRAL.LIST.url + PROJECT_ROUTES.REFERRAL.REFERRALOFFICES.LIST.url);
                break;
            }
            case 'expiringdocuments': {

                this.router.navigateByUrl(PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DOCUMENTS.LIST.url + PROJECT_ROUTES.DOCUMENTS.EXPIRINGDOCUMENTS.LIST.url);
                break;
            }
        }
    }
    getSubmenuTitle() {
        return this.submenuTitle;
    }

    getReferralOffice() {
        return this.referralOffice;
    }

    setReferralOffice(office: string) {
        this.referralOffice = office;
    }

    getAnnouncement() {
        return this.announcement;
    }

    setAnnouncement(msg: string) {
        this.announcement = msg;
    }


}
