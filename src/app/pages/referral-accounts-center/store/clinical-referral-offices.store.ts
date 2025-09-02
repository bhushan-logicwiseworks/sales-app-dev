import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetClinicalReferralOffices } from 'src/app/interfaces/clinical-referral-offices.interface';

type ClinicalReferralOfficeState = {
  isLoading: boolean;
  error: string | null;
  clinicalReferralOfficeList: GetClinicalReferralOffices
};

const initialState: ClinicalReferralOfficeState = {
  isLoading: false,
  error: null,
  clinicalReferralOfficeList:[]
};

export const ClinicalReferralOfficeStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
      async loadClinicalReferralOffices(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const clinicalReferralOfficeList = await lastValueFrom(
            apiServices.getClinicalReferralOffices()
          );
            loadingService.hideLoader();
          patchState(store, {clinicalReferralOfficeList:clinicalReferralOfficeList});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadClinicalReferralOffices }) {
      loadClinicalReferralOffices();
    },
})
);
