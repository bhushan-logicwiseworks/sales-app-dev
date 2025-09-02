import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetPlatinumReferralOffices } from 'src/app/interfaces/platinum-referral-offices.interface';

type PlatinumReferralOfficeState = {
  isLoading: boolean;
  error: string | null;
  platinumReferralOfficeList: GetPlatinumReferralOffices
};

const initialState: PlatinumReferralOfficeState = {
  isLoading: false,
  error: null,
  platinumReferralOfficeList:[]
};

export const PlatinumReferralOfficeStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
      async loadPlatinumReferralOffices(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const platinumReferralOfficeList = await lastValueFrom(
            apiServices.getPlatinumReferralProgramAccounts()
          );
            loadingService.hideLoader();
          patchState(store, {platinumReferralOfficeList:platinumReferralOfficeList});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadPlatinumReferralOffices }) {
        loadPlatinumReferralOffices();
    },
})
);
