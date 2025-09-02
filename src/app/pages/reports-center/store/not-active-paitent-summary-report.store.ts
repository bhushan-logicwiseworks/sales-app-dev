import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { PatientDetails } from 'src/app/interfaces/patient.interface';

type NotActivePatientSummaryReportState = {
  isLoading: boolean;
  error: string | null;
  notActivePatientSummary: PatientDetails | null;

};

const initialState: NotActivePatientSummaryReportState = {
  isLoading: false,
  error: null,
  notActivePatientSummary: null,
};

export const NotActivePatientSummaryReportStore = signalStore(
  withState(initialState),
  withEntities<PatientDetails>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadNotActivePatientSummary(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const notActivePatientSummary = await lastValueFrom(
            apiServices.getPatientSummaryNotActiveReport()
          );
          loadingService.hideLoader();
          patchState(store, setAllEntities(notActivePatientSummary));
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({loadNotActivePatientSummary }) {
      loadNotActivePatientSummary();
    },
})
);
