import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { PatientDetails } from 'src/app/interfaces/patient.interface';

type PatientSummaryReportState = {
  isLoading: boolean;
  error: string | null;
  activePatientSummary: PatientDetails | null;

};

const initialState: PatientSummaryReportState = {
  isLoading: false,
  error: null,
  activePatientSummary: null,
};

export const PatientSummaryReportStore = signalStore(
  withState(initialState),
  withEntities<PatientDetails>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadActivePatientSummary(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const activePatientSummary = await lastValueFrom(
            apiServices.getPatientSummaryReport()
          );
          loadingService.hideLoader();
          patchState(store, setAllEntities(activePatientSummary));
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadActivePatientSummary }) {
      loadActivePatientSummary();
    },
})
);
