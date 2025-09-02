import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { lastValueFrom } from 'rxjs';
import { AlertControllerService } from 'src/app/service/alert.service';
import { _, TranslateService } from '@ngx-translate/core';
import { NavController } from '@ionic/angular/standalone';

type DocumentScannerState = {
    isLoading: boolean;
    error: string | null;
};

const initialState: DocumentScannerState = {
    isLoading: false,
    error: null,
};
export const DocumentScannerStore = signalStore(
    withState(initialState),
    withMethods(
        (
            store,
            apiServices = inject(ApiServices),
            navCtr = inject(NavController),
            loadingService = inject(LoadingService),
            alertControllerService = inject(AlertControllerService),
            translate = inject(TranslateService)
        ) => ({
            async loadScanDocument(formData: Blob): Promise<void> {
                try {
                    loadingService.showLoader();
                    patchState(store, { isLoading: true });
                    const data = await lastValueFrom(
                        apiServices.uploadScannedDoc(formData)
                    );
                    if (data == 'success') {
                        patchState(store, { isLoading: false, error: null });
                        await alertControllerService.ValidationAlert(
                            translate.instant(_('SCAN_SUCCESS_MESSAGE_TITLE')),
                            translate.instant(_('SCAN_SUCCESS_MESSAGE'))
                        );
                    }
                } catch (error: any) {
                    const errorMessage = error.message;
                    patchState(store, { error: errorMessage, isLoading: false });
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('SCAN_ERROR_MESSAGE_TITLE')),
                        translate.instant(_('SWO_ERROR'))
                    );
                } finally {
                    navCtr.back();
                    await loadingService.hideLoader();
                }
            },
        })
    )
);
