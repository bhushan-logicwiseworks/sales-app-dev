import { ChangeDetectionStrategy, Component, Input, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactNote } from 'src/app/interfaces/contact-note.interface';
import { PatientDetailsStore } from '../patient-center/store/patient.details.store';
import { _, TranslateService } from '@ngx-translate/core';
import { ModalController, IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonTextarea, IonRadioGroup, IonItem, IonRadio, IonFooter } from '@ionic/angular/standalone';
import { AlertControllerService } from 'src/app/service/alert.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-contact-note',
    templateUrl: './contact-note.page.html',
    styleUrls: ['./contact-note.page.scss'],
    providers: [PatientDetailsStore],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonTextarea, FormsModule, NgIf, IonRadioGroup, IonItem, IonRadio, IonFooter]
})
export class ContactNotePage implements OnInit {
    readonly store = inject(PatientDetailsStore);

    note: string = '';
    selectedRadioItem: any = '';
    showDisposition: boolean = false;

    @Input() patId!: string;
    @Input() headerColor!: string;
    @Input() source!: string;

    constructor(
        public modalController: ModalController,
        public activatedRoute: ActivatedRoute,
        public alertControllerService: AlertControllerService,
        private translate: TranslateService
    ) { }

    ngOnInit() {
        if (this.source == 'pireport') {
            this.showDisposition = true;
        } else {
            this.showDisposition = false;
        }
    }

    saveNote() {
        if (this.showDisposition == true) {
            if (this.patId == '' || this.note == '' || this.selectedRadioItem == '') {
                this.alertControllerService.ValidationAlert(
                    this.translate.instant(_('NOTE_ERROR_TITLE')),
                    this.translate.instant(_('NOTE_ERROR'))
                );
            } else {
                const dto: ContactNote = {
                    patientId: this.patId,
                    type: 'SALESREP',
                    note: this.note.toUpperCase(),
                    disposition: this.selectedRadioItem.value,
                };
                this.store.saveContactNote(dto, this.patId);
                this.dismiss(true);
            }
        } else {
            if (this.patId == '' || this.note == '') {
                this.alertControllerService.ValidationAlert(
                    this.translate.instant(_('NOTE_ERROR_TITLE')),
                    this.translate.instant(_('NOTE_ERROR'))
                );
            } else {
                const dto: ContactNote = {
                    patientId: this.patId,
                    type: 'SALESREP',
                    note: this.note.toUpperCase(),
                    disposition: '',
                };
                this.store.saveContactNote(dto, this.patId);
                this.dismiss(true);
            }
        }
    }

    radioGroupChange(event: { detail: any }) {
        this.selectedRadioItem = event.detail;
    }

    dismiss(isSaveData: boolean) {
        if (isSaveData == true) {
            this.modalController.dismiss({
                dismissed: true,
                isSaveData: true
            });
        } else {
            this.modalController.dismiss({
                dismissed: true,
                isSaveData: false
            });
        }
    }
}
