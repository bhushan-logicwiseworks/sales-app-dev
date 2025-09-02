import { inject } from '@angular/core';
import {
    patchState,
    signalStore,
    type,
    withHooks,
    withMethods,
    withState,
} from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities, setEntities, addEntities, updateEntity, updateAllEntities, addEntity } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { PatientDetails } from 'src/app/interfaces/patient.interface';

type PatientsDataState = {
    isLoading: boolean;
    error: string | null;
};

const initialState: PatientsDataState = {
    isLoading: false,
    error: null,
};

export const PatientsDataStore = signalStore(
    withState(initialState),
    withEntities<PatientDetails>(),
    withEntities({ entity: type<PatientDetails>(), collection: 'selctedPaitentDetails' }),
    withMethods(
        (
            store,
            apiServices = inject(ApiServices),
            loadingService = inject(LoadingService)
        ) => ({
            async loadAllPatientsdetail(): Promise<void> {
                try {
                    loadingService.showLoader();
                    patchState(store, { isLoading: true });
                    const patientsDetail = await lastValueFrom(
                        apiServices.getPatients()
                    );
                    patchState(store, setAllEntities(patientsDetail));
                    loadingService.hideLoader();
                } catch (error) {
                } finally {
                    patchState(store, { isLoading: false });
                    loadingService.hideLoader();
                }
            },
            
            
        }),

    ),
    withHooks({
        onInit({ loadAllPatientsdetail }) {
            loadAllPatientsdetail();
        },
    })
);
