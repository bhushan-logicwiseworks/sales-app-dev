import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import {
  GetPatientDetailsGroupByReferralCompany,
  PatientDetailsGroupByReferralCompany,
} from 'src/app/interfaces/patient.interface';

type PendingPatientsState = {
  isLoading: boolean;
  error: string | null;
  pendingPatientsInfo: GetPatientDetailsGroupByReferralCompany

};

const initialState: PendingPatientsState = {
  isLoading: false,
  error: null,
  pendingPatientsInfo:[],


};

export const PendingPatientsStore = signalStore(
  withState(initialState),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService),
    ) => ({
      async loadPendingPatients(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const pendingPatientsInfo = await lastValueFrom(
            apiServices.getPendingPatients()
          );
          const pendingPatientsInfoByReferralCompany = pendingPatientsInfo.reduce((result, patientSummaryObj) => {
            if (!result[patientSummaryObj.referCompany]) {
              result[patientSummaryObj.referCompany] = {
                name: patientSummaryObj.referCompany,
                patientList: [],
                referCompany: '',
                patientIds: ''
              }
            }
            result[patientSummaryObj.referCompany].patientList.push(patientSummaryObj)
            result[patientSummaryObj.referCompany].referCompany += `${patientSummaryObj.firstname} ${patientSummaryObj.lastname} `;
            result[patientSummaryObj.referCompany].patientIds += patientSummaryObj.id.toString() + '';
            return result;
          }, {} as Record<string, PatientDetailsGroupByReferralCompany>);
          loadingService.hideLoader();
          patchState(store, { pendingPatientsInfo: Object.values(pendingPatientsInfoByReferralCompany) });
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadPendingPatients }) {
      loadPendingPatients();
    },
  })
);
