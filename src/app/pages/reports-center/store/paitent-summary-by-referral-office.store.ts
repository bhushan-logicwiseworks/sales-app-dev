import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { GetPatientSummaryByReferralOffice, PatientSummaryByReferralOfficeList } from 'src/app/interfaces/patient-summary-by-referral-office.interface';

type PatientSummaryReportByReferralOfficeState = {
  isLoading: boolean;
  error: string | null;
  patientSummaryByReferralOffice: GetPatientSummaryByReferralOffice 
};

const initialState: PatientSummaryReportByReferralOfficeState = {
  isLoading: false,
  error: null,
  patientSummaryByReferralOffice: [],
};

export const PatientSummaryReportByReferralOfficeStore = signalStore(
  withState(initialState),
  withEntities<PatientSummaryByReferralOfficeList>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadPatientSummaryByReferralOffice(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const patientSummaryByPhysician = await lastValueFrom(
            apiServices.getPatientsByCompany()
          );
          
          const patientsByReferralOffice = patientSummaryByPhysician.reduce((result, patientSummaryObj) => {
            if (!result[patientSummaryObj.company]) {
              result[patientSummaryObj.company] = {
                name: patientSummaryObj.company,
                patientList: [],
                patientNames: '',
                patientIds: ''
              }
            }
            result[patientSummaryObj.company].patientList.push(patientSummaryObj)
            result[patientSummaryObj.company].patientNames+= `${patientSummaryObj.firstname} ${patientSummaryObj.lastname} `;
            result[patientSummaryObj.company].patientIds+=patientSummaryObj.id.toString() + '';
            return result;
          }, {} as Record<string, PatientSummaryByReferralOfficeList>);
          loadingService.hideLoader();
          patchState(store, {patientSummaryByReferralOffice: Object.values(patientsByReferralOffice)});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadPatientSummaryByReferralOffice }) {
        loadPatientSummaryByReferralOffice();
    },
})
);


