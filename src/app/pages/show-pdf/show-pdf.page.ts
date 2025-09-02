import {
    Component,
    Input,
    OnInit,
    inject,
    effect,
    ElementRef,
    ViewChild,
    Renderer2,
} from '@angular/core';
import { ModalController, IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonList } from '@ionic/angular/standalone';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { PatientDetailsStore } from '../patient-center/store/patient.details.store';
import { getState } from '@ngrx/signals';
import { PinchZoomComponent } from '@meddv/ngx-pinch-zoom';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
    selector: 'app-show-pdf',
    templateUrl: './show-pdf.page.html',
    styleUrls: ['./show-pdf.page.scss'],
    providers: [PatientDetailsStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonList, PinchZoomComponent, PdfViewerModule]
})
export class ShowPdfPage implements OnInit {
    readonly store = inject(PatientDetailsStore);
    @Input() docId!: number;
    @Input() headerColor!: string;
    file: any;
    blobUrl!: string;
    zoomTo: any;

    constructor(
        public modalController: ModalController,
        public apiServices: ApiServices,
        public loadingService: LoadingService,
    ) {
        effect(() => {
            const state = getState(this.store);
            this.blobUrl = state.pdfFile;
        });
    }

    ngOnInit() {
        this.store.loadPdfFile(this.docId);
    }

    dismiss() {
        this.modalController.dismiss({
            dismissed: true,
        });
    }

}
