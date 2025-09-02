import { computed, inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { forkJoin, lastValueFrom, map, pipe, switchMap, tap } from 'rxjs';
import {
  PatientDates,
  PatientDetails,
  PatientDoctor,
  PatientDocuments,
  PatientInsurance,
} from 'src/app/interfaces/patient.interface';
import { Router } from '@angular/router';
import { _, TranslateService } from '@ngx-translate/core';
import { AlertControllerService } from 'src/app/service/alert.service';
import { b64toBlob } from 'src/app/interfaces/b64toBlob';
import { GetExpiringDocuments } from 'src/app/interfaces/expiring-documents.interface';
import { ContactNote } from 'src/app/interfaces/contact-note.interface';

type PatientDetailsState = {
  isLoading: boolean;
  error: string | null;
  patientInfo: PatientDetails | null;
  patientDoctorInfo: PatientDoctor | null;
  patientInsurances: PatientInsurance[];
  patientDates: PatientDates | null;
  patientNotes: GetExpiringDocuments
  patientOrders: any[];
  pdfFile: string;
};

const initialState: PatientDetailsState = {
  isLoading: false,
  error: null,
  patientInfo: null,
  patientDoctorInfo: null,
  patientInsurances: [],
  patientDates: null,
  patientNotes: [],
  patientOrders: [],
  pdfFile: '',
};

export const PatientDetailsStore = signalStore(
  withState(initialState),
  withEntities<PatientDocuments>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
      alertControllerService = inject(AlertControllerService),
      translate = inject(TranslateService)
    ) => ({
      async loadPdfFile(id: number) {
        await loadingService.showLoader();
        patchState(store, { isLoading: true, error: null });
        try {
          const rowList = await lastValueFrom(apiServices.viewFile(id));
          let pdfObject =
            Array.isArray(rowList) && rowList.length ? rowList[0] : null;
          const blob = b64toBlob(pdfObject.fileBlob, 'application/pdf');
          const blobUrl = URL.createObjectURL(blob);
          await loadingService.hideLoader();
          patchState(store, {
            pdfFile: blobUrl,
            isLoading: false,
          });
        } catch (error: any) {
          const errorMessage = error.message;
          patchState(store, { error: errorMessage, isLoading: false });
          await alertControllerService.ValidationAlert(
            translate.instant(_('NOTE_ERROR_TITLE')),
            translate.instant(_('VISITNOT_ERROR'))            
          );
        } finally {
          await loadingService.hideLoader();
        }
      },
      async saveContactNote(contactNote: ContactNote,id: string) {
        await loadingService.showLoader();
        patchState(store, { isLoading: true, error: null });
        try {
          await lastValueFrom(apiServices.saveNote(contactNote));
          await loadingService.hideLoader();
          patchState(store, { isLoading: false, error: null });
          // await this.fetchUpdatedPatientNote(id)
          await alertControllerService.ValidationAlert(
            translate.instant(_('NOTE_SUCCESS_MESSAGE_TITLE')),
            translate.instant(_('NOTE_SUCCESS_MESSAGE'))            
          );
        } catch (error: any) {
          await loadingService.hideLoader();
          const errorMessage = error.message;
          patchState(store, { error: errorMessage, isLoading: false });
          await alertControllerService.ValidationAlert(
            translate.instant(_('NOTE_ERROR_TITLE')),
            translate.instant(_('NOTE_ERROR'))            
          );
        } finally {
          await loadingService.hideLoader();
        }
      },
      async sendVisitNotes(id: string) {
        loadingService.showLoader();
        patchState(store, { isLoading: true, error: null }); // Clear any previous errors
        try {
          await lastValueFrom(apiServices.sendvisitnotes(id));
          patchState(store, { isLoading: false, error: null });
          await alertControllerService.ValidationAlert(
            translate.instant(_('VISITNOT_TITLE')),
            translate.instant(_('VISITNOT_SUCCESS'))            
          );
        } catch (error: any) {
          const errorMessage = error.message;
          patchState(store, { error: errorMessage, isLoading: false });
          await alertControllerService.ValidationAlert(
            translate.instant(_('VISITNOT_TITLE')),
            translate.instant(_('VISITNOT_ERROR'))            
          );
        } finally {
          await loadingService.hideLoader();
        }
      },

      async sendSwo(id: string) {
        await loadingService.showLoader();
        patchState(store, { isLoading: true, error: null }); // Clear any previous errors
        try {
          await lastValueFrom(apiServices.sendswo(id));
          patchState(store, { isLoading: false, error: null });
          await alertControllerService.ValidationAlert(
            translate.instant(_('SWO_TITLE')),
            translate.instant(_('SWO_SUCCESS'))
          );
        } catch (error: any) {
          const errorMessage = error.message;
          await loadingService.hideLoader();
          patchState(store, { error: errorMessage, isLoading: false });
          await alertControllerService.ValidationAlert(
            translate.instant(_('SWO_TITLE')),
            translate.instant(_('SWO_ERROR'))            
          );
        } finally {
          await loadingService.hideLoader();
        }
      },

      // async fetchSelectedPatientDetails(patientId): Promise<void> {
      //     try {
      //         loadingService.showLoader();
      //         patchState(store, { isLoading: true });
      //         const patientInfo = await lastValueFrom(
      //             apiServices.getPatientDetails(patientId)
      //         );
      //         if (Array.isArray(patientInfo) && patientInfo.length > 0) {
      //             const selectedPatientInfo = patientInfo[0];
      //             patchState(store, { patientInfo: selectedPatientInfo, isLoading: false });
      //         } else {
      //             console.error("Invalid or empty patientInfo array");
      //             loadingService.hideLoader();
      //         }
      //         // patchState(store,{patientInfo, isLoading:false});
      //         // loadingService.hideLoader();
      //     } catch (error) {
      //     } finally {
      //         patchState(store, { isLoading: false });
      //         loadingService.hideLoader();
      //     }
      // },

      // async fetchPatientDoctorDetails(patientId): Promise<void> {
      //     try {
      //         loadingService.showLoader();
      //         patchState(store, { isLoading: true });
      //         const patientDoctorInfo = await lastValueFrom(
      //             apiServices.getPatientDoctor(patientId)
      //         );
      //         if (Array.isArray(patientDoctorInfo) && patientDoctorInfo.length > 0) {
      //             const selectedDoctorInfo = patientDoctorInfo[0];
      //             patchState(store, { patientDoctorInfo: selectedDoctorInfo, isLoading: false });
      //             loadingService.hideLoader();
      //         } else {
      //             console.error("Invalid or empty patientInfo array");
      //             loadingService.hideLoader();
      //         }

      //     } catch (error) {
      //     } finally {
      //         patchState(store, { isLoading: false });
      //         loadingService.hideLoader();
      //     }
      // },

      // async fetchPatientInsurance(patientId): Promise<void> {
      //     try {
      //         loadingService.showLoader();
      //         patchState(store, { isLoading: true });
      //         const patientInsurances = await lastValueFrom(
      //             apiServices.getPatientInsurance(patientId)
      //         );
      //         patchState(store,{patientInsurances, isLoading:false});
      //         loadingService.hideLoader();
      //     } catch (error) {
      //     } finally {
      //         patchState(store, { isLoading: false });
      //         loadingService.hideLoader();
      //     }
      // },

      // async fetchPatientDates(patientId): Promise<void> {
      //     try {
      //         loadingService.showLoader();
      //         patchState(store, { isLoading: true });
      //         const patientDates = await lastValueFrom(
      //             apiServices.getPatientDates(patientId)
      //         );
      //         if (Array.isArray(patientDates) && patientDates.length > 0) {
      //             const selectedpatientDates = patientDates[0];
      //             patchState(store, { patientDates: selectedpatientDates, isLoading: false });
      //             loadingService.hideLoader();
      //         } else {
      //             console.error("Invalid or empty patientInfo array");
      //             loadingService.hideLoader();
      //         }
      //     } catch (error) {
      //     } finally {
      //         patchState(store, { isLoading: false });
      //         loadingService.hideLoader();
      //     }
      // },

      // async fetchPatientDocument(patientId): Promise<void> {
      //     loadingService.showLoader();
      //     try {
      //       patchState(store, { isLoading: true });
      //       const patientDocuments = await lastValueFrom(
      //         apiServices.getPatientDocuments(patientId)
      //       );
      //       patchState(store, setAllEntities(patientDocuments));
      //       loadingService.hideLoader();
      //     } catch (error) {
      //     } finally {
      //       patchState(store, { isLoading: false });
      //       loadingService.hideLoader();
      //     }
      // },

      // async fetchUpdatedPatientNote(patientId): Promise<void> {
      //   try {
      //     // loadingService.showLoader();
      //     patchState(store, { isLoading: true });
      //     const patientNotes = await lastValueFrom(
      //       apiServices.getPatientNotes(patientId)
      //     );
      //     loadingService.hideLoader();
      //     console.log("patientNotes",patientNotes)
      //     patchState(store,setAllEntities(patientNotes));
      //   } catch (error) {
      //   } finally {
      //     patchState(store, { isLoading: false });
      //     loadingService.hideLoader();
      //   }
      // },
      loadPatientDetails: rxMethod<string>(
        pipe(
          tap(() => patchState(store, { isLoading: true })),
          switchMap((patientId) => {
            loadingService.showLoader();

            const mapFirstResult = (result: unknown) =>
              Array.isArray(result) && result.length ? result[0] : result;
            // used to load patient info
            const patientDetailsEndpoint = apiServices
              .getPatientDetails(patientId)
              .pipe(map(mapFirstResult));
            // used to load patient doctor info
            const patientDoctorDetailsEndpoint = apiServices
              .getPatientDoctor(patientId)
              .pipe(map(mapFirstResult));
            // used to load patient insurance info
            const patientInsuranceDetailsEndpoint =
              apiServices.getPatientInsurance(patientId);
            // used to load patient date info
            const patientDatesEndpoint = apiServices
              .getPatientDates(patientId)
              .pipe(map(mapFirstResult));
            // used to load patient documents info
            const patientDocsEndpoint =
              apiServices.getPatientDocuments(patientId);

            // used to load patient notes
            const patientNotesEndpoint = apiServices.getPatientNotes(patientId);

            // used to load patient documents info
            const patientOrderHistoryEndpoint =
              apiServices.getOrderHistory(patientId);

            const apiCalls = forkJoin([
              patientDetailsEndpoint,
              patientDoctorDetailsEndpoint,
              patientInsuranceDetailsEndpoint,
              patientDatesEndpoint,
              patientDocsEndpoint,
              patientNotesEndpoint,
              patientOrderHistoryEndpoint,
            ]);

            const handleResponse = (response: Array<any>) => {
              const [
                patientInfo,
                patientDoctorInfo,
                patientInsuranceInfo,
                patientDatesInfo,
                patientDocuments,
                patientNotes,
                patientOrders,
              ] = response;
              patchState(store, setAllEntities(patientDocuments));
              patchState(store, {
                patientInfo,
                patientDoctorInfo,
                patientInsurances: patientInsuranceInfo,
                patientDates: patientDatesInfo,
                patientNotes,
                patientOrders,
              });
            };

            return apiCalls.pipe(
              tapResponse({
                next: handleResponse,
                error: console.error,
                finalize: () => {
                  loadingService.hideLoader();
                  patchState(store, { isLoading: false });
                },
              })
            );
          })
        )
      ),
    })
  )
);




