import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetReferralPortalImpersonates } from 'src/app/interfaces/referral-portal-impersonate.interface';
import { AlertControllerService } from 'src/app/service/alert.service';

type ReferralPortalImpersonateState = {
  isLoading: boolean;
  error: string | null;
  referralPortalImpersonateOfficeList: GetReferralPortalImpersonates
};

const initialState: ReferralPortalImpersonateState = {
  isLoading: false,
  error: null,
  referralPortalImpersonateOfficeList:[]
};

export const  ReferralPortalImpersonateStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      alertControllerService = inject(AlertControllerService),
      loadingService = inject(LoadingService),
    ) => ({
      async loadReferralImpersonateOffices(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const referralPortalImpersonateOfficeList = await lastValueFrom(
            apiServices.getReferralPortalAccounts()
          );
            loadingService.hideLoader();
          patchState(store, {referralPortalImpersonateOfficeList:referralPortalImpersonateOfficeList});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },

      async saveImpersonate(dto: { company: string; taxId: number; }): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          await lastValueFrom(
            apiServices.saveImpersonate(dto)
          );
            loadingService.hideLoader();
            alertControllerService.ValidationAlert('Success','Request completed successfully!')
          patchState(store, {isLoading:false});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadReferralImpersonateOffices }) {
        loadReferralImpersonateOffices();
    },
})
);
