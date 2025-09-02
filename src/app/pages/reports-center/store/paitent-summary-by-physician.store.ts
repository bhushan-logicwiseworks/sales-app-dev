import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { GetPatientSummaryByPhysicians, PatientSummaryByPhysicianList } from 'src/app/interfaces/patient-summary-by-physician.interface';

type PatientSummaryReportByPhysicianState = {
  isLoading: boolean;
  error: string | null;
  patientSummaryByPhysician: GetPatientSummaryByPhysicians;
};

const initialState: PatientSummaryReportByPhysicianState = {
  isLoading: false,
  error: null,
  patientSummaryByPhysician: [],
};

export const PatientSummaryReportByPhysicianStore = signalStore(
  withState(initialState),
  withEntities<PatientSummaryByPhysicianList>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadPatientSummaryByPhysician(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const patientSummaryByPhysician = await lastValueFrom(
            apiServices.getPatientsByPhysician()
          );
          
          const patientsByPhysician = patientSummaryByPhysician.reduce((result, patientSummaryObj) => {
            if (!result[patientSummaryObj.physicianName]) {
              result[patientSummaryObj.physicianName] = {
                name: patientSummaryObj.physicianName,
                patientList: [],
                patientNames: '',
                patientIds: ''
              }
            }
            result[patientSummaryObj.physicianName].patientList.push(patientSummaryObj)
            result[patientSummaryObj.physicianName].patientNames+= `${patientSummaryObj.firstname} ${patientSummaryObj.lastname} `;
            result[patientSummaryObj.physicianName].patientIds+=patientSummaryObj.id.toString() + '';
            return result;
          }, {} as Record<string, PatientSummaryByPhysicianList>);
          loadingService.hideLoader();
          patchState(store, {patientSummaryByPhysician: Object.values(patientsByPhysician)});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadPatientSummaryByPhysician }) {
      loadPatientSummaryByPhysician();
    },
})
);


