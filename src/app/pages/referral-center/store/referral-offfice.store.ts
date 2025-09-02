import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';
import { lastValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import { _, TranslateService } from '@ngx-translate/core';
import { PROJECT_ROUTES } from 'src/app/constants/routes.constants';
import { ReferralOffice } from 'src/app/interfaces/referrer-details.interface';
import { AlertControllerService } from 'src/app/service/alert.service';
import { ModalController, NavController } from '@ionic/angular/standalone';
import { GetReferralOfficesName } from 'src/app/interfaces/referral-offices-list.interface';

type ReferralOfficeDataState = {
    isLoading: boolean;
    error: string | null;
    referralOfficeDetails: ReferralOffice | null | undefined;
    referralOfficeList: GetReferralOfficesName
};

const initialState: ReferralOfficeDataState = {
    isLoading: false,
    error: null,
    referralOfficeDetails: null,
    referralOfficeList: []
};

export const ReferralOfficeDataStore = signalStore(
    withState(initialState),
    withMethods(
        (
            store,
            apiServices = inject(ApiServices),
            loadingService = inject(LoadingService),
            navCtrl = inject(NavController),
            router = inject(Router),
            alertControllerService = inject(AlertControllerService),
            translate = inject(TranslateService),
            modalController = inject(ModalController)
        ) => ({
            async loadReferralOffices(): Promise<void> {
                try {
                    loadingService.showLoader();
                    patchState(store, { isLoading: true });
                    const referralOfficeList = await lastValueFrom(
                        apiServices.getReferralOffices()
                    );
                    loadingService.hideLoader();
                    patchState(store, { referralOfficeList: referralOfficeList });
                } catch (error) {
                } finally {
                    patchState(store, { isLoading: false });
                    loadingService.hideLoader();
                }
            },
            async loadReferralOfficeDetails(referralId: string): Promise<void> {
                try {
                    patchState(store, { isLoading: true });
                    const referralOfficeDetails = await lastValueFrom(
                        apiServices.getReferralOfficeDetails(referralId)
                    );
                    patchState(store, {
                        referralOfficeDetails:
                            Array.isArray(referralOfficeDetails) &&
                                referralOfficeDetails.length
                                ? referralOfficeDetails[0]
                                : null,
                        isLoading: false,
                    });
                    loadingService.hideLoader();
                } catch (error) {
                    loadingService.hideLoader();
                } finally {
                    patchState(store, { isLoading: false });
                    loadingService.hideLoader();
                }
            },
            async updateReferralDetails(referralDetails: ReferralOffice, color: string, referId: string, patId: string) {
                patchState(store, { isLoading: true, error: null });
                loadingService.showLoader();
                try {
                    await lastValueFrom(apiServices.saveReferral(referralDetails));
                    patchState(store, { isLoading: false, error: null });
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('OFFICE_SUCCESS_TITELE')),
                        translate.instant(_('OFFICE_SUCCESS_MESSAGE'))
                    );
                    modalController.dismiss({
                        result: 'saved',
                    });

                    navCtrl.back()

                    // console.log(patId)
                    // console.log( PROJECT_ROUTES.PATIENTDETAILS +
                    //   color +
                    //   '/' +
                    //   patId +
                    //   PROJECT_ROUTES.REFERRALOFFICEDETAILS +
                    //   color +
                    //   '/' +
                    //   referId)
                    // router.navigate([
                    //   PROJECT_ROUTES.PATIENTDETAILS +
                    //     color +
                    //     '/' +
                    //     patId +
                    //     PROJECT_ROUTES.REFERRALOFFICEDETAILS +
                    //     color +
                    //     '/' +
                    //     referId,
                    // ]);
                } catch (error: any) {
                    const errorMessage = error.message;
                    patchState(store, { error: errorMessage, isLoading: false });
                    router.navigate([
                        PROJECT_ROUTES.REFERRALOFFICEDETAILS + color + '/' + referId,
                    ]);
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('NOTE_ERROR_TITLE')),
                        translate.instant(_('OFFICE_SUCCESS_ERROR'))
                    );
                } finally {
                    loadingService.hideLoader();
                }
            },
        })
    ),
    withHooks({
        onInit({ loadReferralOffices }) {
            loadReferralOffices();
        },
    })
);
