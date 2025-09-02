import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetPatientReferral12Month } from 'src/app/interfaces/referral-account-details.interface';

type ReferralByMonthCGMDetailsState = {
  isLoading: boolean;
  error: string | null;
  referralByMonthCGM: GetPatientReferral12Month

};

const initialState: ReferralByMonthCGMDetailsState = {
  isLoading: false,
  error: null,
  referralByMonthCGM:[]
};

export const ReferralByMonthCGMDetailsStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
      async loadReferralsByMonth(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const referralByMonthCGM = await lastValueFrom(
            apiServices.getReferralsByMonth()
          );
            loadingService.hideLoader();
          patchState(store, {referralByMonthCGM:referralByMonthCGM});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadReferralsByMonth }) {
      loadReferralsByMonth();
    },
})
);
