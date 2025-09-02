import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnInit,
    ViewChild,
    effect,
    inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent, IonItem, IonLabel } from '@ionic/angular/standalone';
import Chart from 'chart.js/auto';
import { MONTHS } from 'src/app/constants/subpages.constants';
import { ReferralByMonthCGMDetailsStore } from '../store/referral-by-month-cgm-details.store';
import { GetPatientReferral12Month } from 'src/app/interfaces/referral-account-details.interface';
import { getState } from '@ngrx/signals';
import { UntilDestroy } from '@ngneat/until-destroy';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { NgFor } from '@angular/common'; // Import the datalabels plugin
Chart.register(ChartDataLabels);
@Component({
    selector: 'app-referrals-by-month-cgm',
    templateUrl: './referrals-by-month-cgm.page.html',
    styleUrls: ['./referrals-by-month-cgm.page.scss'],
    providers: [ReferralByMonthCGMDetailsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent, NgFor, IonItem, IonLabel]
})
export class ReferralsByMonthCgmPage implements OnInit {
    readonly store = inject(ReferralByMonthCGMDetailsStore);
    @ViewChild('valueBarsCanvas', { static: true }) valueBarsCanvas!: ElementRef;
    labelResult: string[] = [];
    dataResult: number[] = [];
    headerColor!: string;
    chartData!: GetPatientReferral12Month;
    percentResult: any[] = [];
    months = MONTHS;
    valueBarsChart!: Chart;
    backDefaultHref = PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.DASHBOARD.LIST.url

    constructor(
        public activatedRoute: ActivatedRoute,
        private navCtrl: NavController,
        private cdr: ChangeDetectorRef
    ) {
        effect(() => {
            this.chartData = [];
            const state = getState(this.store);
            if (state.referralByMonthCGM.length) {
                this.chartData = state.referralByMonthCGM.sort((a, b) => a.year > b.year ? 1 : -1);
                this.createChart();
            }
        });
    }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data['color'];
    }
    getData(): void {
        this.store.loadReferralsByMonth();
    }

    getReportValues(): void {
        this.chartData.forEach((data, index) => {
            const thisMonth = +data.month - 1;
            const thisYear: string = data.year;
            const thisValue = data.count;
            const thisMonthName = this.months[thisMonth].name;
            const nextMonthIndex = (thisMonth + 1) % 12;
            const nextMonthName = this.months[nextMonthIndex].name;
            this.labelResult[index] = `${thisMonthName}-${thisYear.substring(2, 4)}`;
            this.dataResult[index] = thisValue;
            if (index + 1 < this.chartData.length) {
                const nextValue = this.chartData[index + 1].count;
                const thisPercent = (nextValue / thisValue) * 100;
                const percentItem = {
                    month: `${thisMonthName}-${nextMonthName}`,
                    percent: Math.round(thisPercent),
                };
                this.percentResult.push(percentItem);
            }
        });
    }


    // Inside your component class...
    createChart(): void {
        if (this.valueBarsChart) {
            this.valueBarsChart.destroy();
        }
        this.getReportValues();
        const lineColor = 'rgb(93, 173, 226)'; // Color for the line and data points
        const fillColor = 'transparent'; // Color to fill the area under the line

        this.valueBarsChart = new Chart(this.valueBarsCanvas.nativeElement, {
            type: 'line',
            data: {
                labels: this.labelResult,
                datasets: [{
                    label: 'Referrals',
                    data: this.dataResult,
                    backgroundColor: fillColor, // Set fill color for the area under the line
                    borderColor: lineColor,
                    borderWidth: 2,
                    pointBackgroundColor: lineColor,
                    pointBorderColor: 'white', // Set point border color
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    fill: true, // Fill the area under the line
                }]
            },
            options: {
                elements: {
                    point: {
                        pointStyle: false
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) label += context.parsed.y;
                                return label;
                            },
                        },
                    },
                    datalabels: { // Configuration for datalabels plugin
                        color: 'black', // Data label text color
                        align: 'top', // Align data label to the top of the point
                        offset: 8, // Set offset from the point
                        display: false
                    }
                },
                scales: {
                    x: { ticks: { color: '#777' } },
                    y: { ticks: { color: '#777' } },
                },
            },
        });
        this.cdr.detectChanges()

    }

    navigateBackPage(): void {
        this.navCtrl.back();
    }
}
