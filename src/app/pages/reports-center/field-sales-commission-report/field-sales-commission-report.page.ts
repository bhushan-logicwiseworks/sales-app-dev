import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { COLORS } from 'src/app/constants/color.constants';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { UserService } from 'src/app/service/user.service';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';

@Component({
    selector: 'app-field-sales-commission-report',
    templateUrl: './field-sales-commission-report.page.html',
    styleUrls: ['./field-sales-commission-report.page.scss'],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class FieldSalesCommissionReportPage implements OnInit {
    animation!: string;
    headerColor!: string;
    salesrepid: any;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.REPORTS.LIST.url
    constructor(public router: Router, public activatedRoute: ActivatedRoute, public userService: UserService) { }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
        // this.salesrepid = this.authService.salesid;
    }

    ionViewWillEnter() {
        this.animation = this.userService.getAnimation();
    }

    openPatient(pat: string) {
        this.router.navigateByUrl(
            PROJECT_ROUTES.PATIENTS.VIEW.urlCreator({ patId: pat }),
            {
                state: {
                    color: COLORS.PURPLE
                }
            }
        );
    }
}
