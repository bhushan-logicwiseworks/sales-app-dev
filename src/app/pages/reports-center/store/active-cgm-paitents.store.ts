import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetActiveCGMPatients } from 'src/app/interfaces/active-cgm-patient.interface';

type ActiveCGMPatientsState = {
  isLoading: boolean;
  error: string | null;
  activeCGMPatients: GetActiveCGMPatients 
};

const initialState: ActiveCGMPatientsState = {
  isLoading: false,
  error: null,
  activeCGMPatients: []

};

export const ActiveCGMPatientsStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
        async loadActiveCGMPatient(): Promise<void> {
            try {
              loadingService.showLoader();
              patchState(store, { isLoading: true });
              const activeCGMPatients = await lastValueFrom(apiServices.getActiveCGMPatientByRep());
              loadingService.hideLoader();
              patchState(store,{activeCGMPatients:activeCGMPatients});
            } catch (error) {
            } finally {
              patchState(store, { isLoading: false });
              loadingService.hideLoader();
            }
          },
    })
  ),
  withHooks({
    onInit({ loadActiveCGMPatient }) {
      loadActiveCGMPatient();
    },
})
);
