import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetPatientPiReports } from 'src/app/interfaces/patient-pi-report.interface';

type PatientPiReportState = {
  isLoading: boolean;
  error: string | null;
  patientPiReports: GetPatientPiReports  
};

const initialState: PatientPiReportState = {
  isLoading: false,
  error: null,
  patientPiReports: []
};

export const PatientPiReportStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
        async loadPatientsByPIStatus(): Promise<void> {
            try {
              loadingService.showLoader();
              patchState(store, { isLoading: true });
              const patientPiReport = await lastValueFrom(apiServices.getPatientsByPIStatus());
              loadingService.hideLoader();
              patchState(store, {patientPiReports:patientPiReport});
            } catch (error) {
            } finally {
              patchState(store, { isLoading: false });
              loadingService.hideLoader();
            }
          },
    })
  ),
  withHooks({
    onInit({ loadPatientsByPIStatus }) {
      loadPatientsByPIStatus();
    },
})
);
