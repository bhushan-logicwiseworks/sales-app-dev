import { inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { ApiServices } from 'src/app/service/api.services';
import { LoadingService } from 'src/app/service/loading.service';
import { forkJoin, lastValueFrom, map, pipe, switchMap, tap } from 'rxjs';
import { GetPatientReferral12Month } from 'src/app/interfaces/referral-account-details.interface';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { CompanyKPISTodayRecord, CompanyKPISMonthlyRecord } from 'src/app/interfaces/companykpis-today-record.interface';

type CompanyKpisDetailsState = {
    isLoading: boolean;
    error: string | null;
    cgmPatientsShippedToday: CompanyKPISTodayRecord | null;
    cgmReferralsEnteredToday: CompanyKPISTodayRecord | null;
    newCGMReferralsShippedToday: CompanyKPISTodayRecord | null;
    pendingCGMPatientReferralsReconciled: CompanyKPISTodayRecord | null;  //COLUMN 2
    cgmPatientsShippedThisMonth: CompanyKPISMonthlyRecord | null;
    billingPerformance: CompanyKPISMonthlyRecord | null;
    newCGMReferralsShippedThisMonth: CompanyKPISTodayRecord | null;
    pendingCGMPatientReferralsReconciledThisMonth: CompanyKPISTodayRecord | null;
    cgmReferralsEnteredThisMonth: CompanyKPISTodayRecord | null;
    totalCGMPatientsConfirmedForShipmentThisMonth: CompanyKPISTodayRecord | null;
    //COLUMN 3
    cgmTotalActivePatientsThisYear: CompanyKPISTodayRecord | null;
    totalPendingCGMReferrals:CompanyKPISTodayRecord | null;
    activeCMNExpiration14Days: CompanyKPISTodayRecord | null;
    averageDaysFromReferralEntryToActiveStatus: CompanyKPISTodayRecord | null;
    percentCGMReferralsTurnedIntoActivePatients: CompanyKPISTodayRecord | null;
    patientsUsingAnswersReorderPortal: CompanyKPISMonthlyRecord | null;

};

const initialState: CompanyKpisDetailsState = {
    isLoading: false,
    error: null,
    cgmPatientsShippedToday: null,
    cgmReferralsEnteredToday: null,
    newCGMReferralsShippedToday: null,
    pendingCGMPatientReferralsReconciled: null,  //COLUMN 2
    cgmPatientsShippedThisMonth: null,
    totalCGMPatientsConfirmedForShipmentThisMonth: null,
    billingPerformance: null,
    newCGMReferralsShippedThisMonth: null,
    pendingCGMPatientReferralsReconciledThisMonth: null,
    cgmReferralsEnteredThisMonth: null,
    //COLUMN 3
    cgmTotalActivePatientsThisYear: null,
    totalPendingCGMReferrals: null,
    activeCMNExpiration14Days: null,
    averageDaysFromReferralEntryToActiveStatus: null,
    percentCGMReferralsTurnedIntoActivePatients: null,
    patientsUsingAnswersReorderPortal: null,
};

export const CompanyKpisDetailsStore = signalStore(
    withState(initialState),
    withMethods(
        (
            store,
            apiServices = inject(ApiServices),
            loadingService = inject(LoadingService),
        ) => ({
            loadCompanyKpisAllDetails: rxMethod<void>(pipe(
                tap(() => patchState(store, { isLoading: true })),
                switchMap(() => {
                    loadingService.showLoader();
                    const mapFirstResult = (result: unknown) =>
                        Array.isArray(result) && result.length ? result[0] : result;
                    const cgmPatientsShippedTodayEndpoint = apiServices.getCGMPatientsShippedToday()
                        .pipe(map(mapFirstResult));
                    const cgmReferralsEnteredTodayEndpoint = apiServices.getCGMReferralsEnteredToday()
                        .pipe(map(mapFirstResult));
                    const newCGMReferralsShippedTodayEndpoint = apiServices.getNewCGMReferralsShippedToday()
                        .pipe(map(mapFirstResult));
                    const pendingCGMPatientReferralsReconciledEndpoint = apiServices.getPendingCGMPatientReferralsReconciled()
                        .pipe(map(mapFirstResult));
                    const cgmPatientsShippedThisMonthEndpoint = apiServices.getCGMPatientsShippedThisMonth()
                        .pipe(map(mapFirstResult));
                    const newCGMReferralsShippedThisMonthEndpoint = apiServices.getNewCGMReferralsShippedThisMonth()
                        .pipe(map(mapFirstResult));
                    const billingPerformanceEndpoint = apiServices.getBillingPerformance()
                        .pipe(map(mapFirstResult));
                    const pendingCGMPatientReferralsReconciledThisMonthEndpoint = apiServices.getPendingCGMPatientReferralsReconciledThisMonth()
                        .pipe(map(mapFirstResult));
                    const cgmReferralsEnteredThisMonthEndpoint = apiServices.getCGMReferralsEnteredThisMonth()
                        .pipe(map(mapFirstResult));
                         // COLUMN 2 - COUNTER 5
                    // const totalCGMPatientsConfirmedShipmentThisMonthEndpoint = apiServices.getTotalCGMPatientsConfirmedShipmentThisMonth()
                    //      .pipe(map(mapFirstResult));
                    const cgmTotalActivePatientsThisYearEndpoint = apiServices.getCGMTotalActivePatientsThisYear()
                        .pipe(map(mapFirstResult));
                    const totalPendingCGMReferralsEndpoint = apiServices.getTotalPendingCGMReferrals()
                        .pipe(map(mapFirstResult));
                    const activeCMNExpiration14DaysEndpoint = apiServices.getActiveCMNExpiration14Days()
                        .pipe(map(mapFirstResult));
                    const averageDaysFromReferralEntryToActiveStatusEndpoint = apiServices.getAverageDaysFromReferralEntryToActiveStatus()
                        .pipe(map(mapFirstResult));
                    const percentCGMReferralsTurnedIntoActivePatientsEndpoint = apiServices.getPercentCGMReferralsTurnedIntoActivePatients()
                        .pipe(map(mapFirstResult));
                    const patientsUsingAnswersReorderPortalEndpoint = apiServices.getPatientsUsingAnswersReorderPortal()
                        .pipe(map(mapFirstResult));
                        
                    const apiCalls = forkJoin([
                        cgmPatientsShippedTodayEndpoint,
                        cgmReferralsEnteredTodayEndpoint,
                        newCGMReferralsShippedTodayEndpoint,
                        pendingCGMPatientReferralsReconciledEndpoint,
                        cgmPatientsShippedThisMonthEndpoint,
                        newCGMReferralsShippedThisMonthEndpoint,
                        billingPerformanceEndpoint,
                        pendingCGMPatientReferralsReconciledThisMonthEndpoint,
                        cgmReferralsEnteredThisMonthEndpoint,
                        // totalCGMPatientsConfirmedShipmentThisMonthEndpoint,
                        cgmTotalActivePatientsThisYearEndpoint,
                        totalPendingCGMReferralsEndpoint,
                        activeCMNExpiration14DaysEndpoint,
                        averageDaysFromReferralEntryToActiveStatusEndpoint,
                        percentCGMReferralsTurnedIntoActivePatientsEndpoint,
                        patientsUsingAnswersReorderPortalEndpoint,
                    ]);

                    const handleResponse = (response: Array<any>) => {
                        const [
                            //COLUMN 1
                            cgmPatientsShippedToday,
                            cgmReferralsEnteredToday,
                            newCGMReferralsShippedToday,
                            pendingCGMPatientReferralsReconciled,
                            // //COLUMN 2
                            cgmPatientsShippedThisMonth,
                            billingPerformance,
                            newCGMReferralsShippedThisMonth,
                            pendingCGMPatientReferralsReconciledThisMonth,
                            cgmReferralsEnteredThisMonth,
                            // TotalCGMPatientsConfirmedForShipmentThisMonth,
                            //COLUMN 3
                            cgmTotalActivePatientsThisYear,
                            totalPendingCGMReferrals,
                            activeCMNExpiration14Days,
                            averageDaysFromReferralEntryToActiveStatus,
                            percentCGMReferralsTurnedIntoActivePatients,
                            patientsUsingAnswersReorderPortal,

                        ] = response;
                        patchState(store, {
                           //COLUMN 1
                           cgmPatientsShippedToday,
                           cgmReferralsEnteredToday,
                           newCGMReferralsShippedToday,
                           pendingCGMPatientReferralsReconciled,
                           // //COLUMN 2
                           cgmPatientsShippedThisMonth,
                           billingPerformance,
                           newCGMReferralsShippedThisMonth,
                           pendingCGMPatientReferralsReconciledThisMonth,
                           cgmReferralsEnteredThisMonth,
                            // TotalCGMPatientsConfirmedForShipmentThisMonth,
                           // //COLUMN 3
                           cgmTotalActivePatientsThisYear,
                           totalPendingCGMReferrals,
                           activeCMNExpiration14Days,
                           averageDaysFromReferralEntryToActiveStatus,
                           percentCGMReferralsTurnedIntoActivePatients,
                           patientsUsingAnswersReorderPortal,
                        });
                    };
                    return apiCalls.pipe(
                        tapResponse({
                          next: handleResponse,
                          error: console.error,
                          finalize: () => {
                            loadingService.hideLoader();
                            patchState(store, { isLoading: false });
                          },
                        })
                      );
                })))

        })
    ),
      withHooks({
        onInit({ loadCompanyKpisAllDetails }) {
          loadCompanyKpisAllDetails()
        },
    })
);
