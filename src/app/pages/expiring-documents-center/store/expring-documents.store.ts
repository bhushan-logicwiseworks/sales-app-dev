import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { GetExpiringDocuments, GroupByExpiringDocumentList } from 'src/app/interfaces/expiring-documents.interface';

type ExpiringDocumentsState = {
  isLoading: boolean;
  error: string | null;
  expiringDocuments: GetExpiringDocuments;
};

const initialState: ExpiringDocumentsState = {
  isLoading: false,
  error: null,
  expiringDocuments: [],
};

export const ExpiringDocumentsStore = signalStore(
  withState(initialState),
  withEntities<GroupByExpiringDocumentList>(),
  withMethods(
    (
      store,
      apiServices = inject(ApiServices),
      loadingService = inject(LoadingService)
    ) => ({
      async loadExpiringDocuments(): Promise<void> {
        try {
          loadingService.showLoader();
          patchState(store, { isLoading: true });
          const expiringDocuments = await lastValueFrom(
            apiServices.getExpiringDocuments()
          );
          const expiringDocumentByCompany = expiringDocuments.reduce((result, expiringDocumentObj) => {
            if (!result[expiringDocumentObj.company]) {
              result[expiringDocumentObj.company] = {
                name: expiringDocumentObj.company,
                expiringDocumentList: [],
                companyName: '',
                companyId: ''
              }
            }
            result[expiringDocumentObj.company].expiringDocumentList.push(expiringDocumentObj);
            result[expiringDocumentObj.company].companyName+= `${expiringDocumentObj.firstname} ${expiringDocumentObj.lastname} `;
            result[expiringDocumentObj.company].companyId+=expiringDocumentObj.id.toString() + '';
            return result;
          }, {} as Record<string, GroupByExpiringDocumentList>);
          loadingService.hideLoader();
          patchState(store, {expiringDocuments: Object.values(expiringDocumentByCompany)});
        } catch (error) {
        } finally {
          patchState(store, { isLoading: false });
          loadingService.hideLoader();
        }
      },
    })
  ),
  withHooks({
    onInit({ loadExpiringDocuments }) {
      loadExpiringDocuments();
    },
})
);


