import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { GetPatientReferral12Month, ReferralAccountDetail } from 'src/app/interfaces/referral-account-details.interface';

type ReferralAccountDetailsState = {
  isLoading: boolean;
  error: string | null;
  referralAccountDetails: ReferralAccountDetail
  patientReferral12Month: GetPatientReferral12Month

};

const initialState: ReferralAccountDetailsState = {
  isLoading: false,
  error: null,
  referralAccountDetails:{
    address:'',
    city:'',
    company:'',
    email:'',
    fax:'',
    firstName:'',
    id:0,
    lastName:'',
    lastReferralSent:'',
    phone:'',
    state:'',
    totalReferrals:0,
    totalReferralsLast12Months:0,
    totalReferralsLast12Weeks:0,
    zip:'',

  },
  patientReferral12Month:[]
};

export const ReferralAccountDetailsStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
      async loadPatientReferral12Month(refId: string): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const patientReferral12Month = await lastValueFrom(
            apiServices.getPatientReferrals12Months(refId)
          );
            loadingService.hideLoader();
          patchState(store, {patientReferral12Month:patientReferral12Month});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },

      async loadPlatinumReferralDetails(refId: string): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const referralAccountDetails = await lastValueFrom(
            apiServices.getPlatinumReferralDetails(refId)
          );
          let referralAccountDetailsObject =
          Array.isArray(referralAccountDetails) && referralAccountDetails.length ? referralAccountDetails[0] : null;
            loadingService.hideLoader();
          patchState(store, {referralAccountDetails:referralAccountDetailsObject});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),

);
