import { Component, OnInit, inject } from '@angular/core';
import { Camera, CameraResultType } from '@capacitor/camera';
import { jsPDF } from 'jspdf';
import { ActivatedRoute } from '@angular/router';
import { DocumentScannerStore } from '../store/document-scanner.store';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { AlertControllerService } from 'src/app/service/alert.service';
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, IonImg } from '@ionic/angular/standalone';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-document-scanner',
    templateUrl: './document-scanner.page.html',
    styleUrls: ['./document-scanner.page.scss'],
    providers: [DocumentScannerStore],
    imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonButton, IonContent, NgIf, IonImg]
})
export class DocumentScannerPage implements OnInit {
    readonly store = inject(DocumentScannerStore);
    public srcImage: string = '';
    public image: string = '';
    public a4Width = 297;
    public a4Height = 210;
    headerColor!: string
    backDefaultHref =
        PROJECT_ROUTES.SUBMENU.LIST.url + PROJECT_ROUTES.UTILITIES.LIST.url;
    constructor(
        public activatedRoute: ActivatedRoute,
        public alertControllerService: AlertControllerService
    ) { }

    ngOnInit() {
        this.headerColor = this.activatedRoute.snapshot.data["color"]
    }

    ionViewDidEnter() {
        this.openCamera();
    }

    async openCamera() {
        const image = await Camera.getPhoto({
            quality: 50,
            width: 800,
            allowEditing: false,
            resultType: CameraResultType.Uri,
        });
        this.image = image.webPath!;
        this.srcImage = image.webPath!;
    }

    sendPhoto() {
        let formData = this.setupDoc(this.image);
        this.store.loadScanDocument(formData);
    }

    setupDoc(image: any) {
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'mm',
            format: 'letter',
        });
        const imgProps = pdf.getImageProperties(image);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(image, 'JPEG', 0, 0, pdfWidth, pdfHeight);
        const out = pdf.output('blob');
        return out;
    }
}
