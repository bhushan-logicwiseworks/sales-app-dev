import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { DailyCummulativeReferralReports } from 'src/app/interfaces/daily-cummulative-referral-report.interface';

type DailyCummulativeReferralReportState = {
  isLoading: boolean;
  error: string | null;
  dailyCummulativeReferralReports: DailyCummulativeReferralReports 
};

const initialState: DailyCummulativeReferralReportState = {
  isLoading: false,
  error: null,
  dailyCummulativeReferralReports: [],
};

export const DailyCummulativeReferralReportStore = signalStore(
  withState(initialState),
  withEntities<DailyCummulativeReferralReports>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadDailyCummulativeReferralReport(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const dailyCummulativeReferralReport = await lastValueFrom(
            apiServices.getDailyCummulativeReport()
          );
          loadingService.hideLoader();
          patchState(store,{dailyCummulativeReferralReports:dailyCummulativeReferralReport});

        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadDailyCummulativeReferralReport }) {
      loadDailyCummulativeReferralReport();
    },
})
);





