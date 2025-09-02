import { inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { InactiveOfficesDisplay } from 'src/app/interfaces/inactiveOffices.interface';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';

type InActvieOfficesDataState = {
  isLoading: boolean;
  error: string | null;
};

const initialState: InActvieOfficesDataState = {
  isLoading: false,
  error: null,
};

export const InActiveOfficesDataStore = signalStore(
  withState(initialState),
  withEntities<InactiveOfficesDisplay>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadInactiveOffices(): Promise<void> {
        try {
         await loadingService.showLoader();
          patchState(store, { isLoading: true });
          const inactiveOffices = await lastValueFrom(
            apiServices.getInactiveOffices()
          );
           await loadingService.hideLoader();
          patchState(store, setAllEntities(inactiveOffices));
        } catch (error) {
        } finally {
          await loadingService.hideLoader();
          patchState(store, { isLoading: false });
        }
      },

    })
  ),
  withHooks({
    onInit({ loadInactiveOffices }) {
      loadInactiveOffices();
    },
  })
);
