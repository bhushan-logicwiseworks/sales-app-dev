import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParamsOptions, HttpRequest } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { endpoint } from '../../global/endpoints';
import {  InactiveOfficesDisplay } from '../interfaces/inactiveOffices.interface';
import { ContactNote } from '../interfaces/contact-note.interface';

import { ReferralOffice } from '../interfaces/referrer-details.interface';
import { ActiveCGMPatients } from '../interfaces/active-cgm-patient.interface';
import { PatientSummaryByPhysician } from '../interfaces/patient-summary-by-physician.interface';
import { DailyCummulativeReferralReport, DailyCummulativeReferralReports } from '../interfaces/daily-cummulative-referral-report.interface';
import { PatientPiReport } from '../interfaces/patient-pi-report.interface';
import { ExpiringDocument } from '../interfaces/expiring-documents.interface';
import { PatientDetails, PatientDoctor, PatientInsurance, PatientDates, PatientDocuments } from '../interfaces/patient.interface';
import { ReferralOfficeName } from '../interfaces/referral-offices-list.interface';
import { ClinicalReferralOffice } from '../interfaces/clinical-referral-offices.interface';
import { PlatinumReferralOffice } from '../interfaces/platinum-referral-offices.interface';
import { ReferralPortalImpersonate } from '../interfaces/referral-portal-impersonate.interface';
import { PatientReferral12Month } from '../interfaces/referral-account-details.interface';
import { CompanyKPISMonthlyRecord, CompanyKPISTodayRecord } from '../interfaces/companykpis-today-record.interface';
import { toFormData } from '../interfaces/to-form-data';
// import { toFormData } from './to-form-data';
// import { ContactNote } from '../interfaces/contact.note.interface';
// import { Impersonate } from '../interfaces/impersonate.interface';
// import { Referral } from '../interfaces/referrer-details.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiServices {

  constructor(private http: HttpClient) {
  }

  /*
  // Post Scanned Document
  */
  // postScannedDoc(imageData: any): Observable<any[]> {
  //   return this.http.post<any[]>(environment.api.url + endpoint.SalesAnswersApp.upload, toFormData({ filesData: imageData }))
  //     .pipe(
  //       tap(_ => {
  //         this.log('post postScannedDoc');
  //       }),
  //       catchError(this.handleError('postScannedDoc', []))
  //     );
  // }

  // uploadScannedDoc(imageData: any) {
  //   return this.http.post(environment.api.url + endpoint.SalesAnswersApp.upload, toFormData({ filesData: imageData }))
  //     .subscribe((response: any) => {
  //       //console.log('response', response);
  //     });
  // }

  /*
  // PATIENTS
  */

  getPatients(): Observable<PatientDetails[]> {
    return this.http.get<PatientDetails[]>(environment.api.url + endpoint.SalesAnswersApp.patients)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatients')
        }),
        catchError(this.handleError('getPatients', []))
      );
  }

  getPatientDetails(patId: string): Observable<PatientDetails> {
    return this.http.get<PatientDetails>(environment.api.url + endpoint.SalesAnswersApp.patientdetails + patId)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getPatientDetails')
      //   }),
      //   catchError(this.handleError('getPatientDetails', []))
      // );
  }

  getPatientDoctor(patId: string): Observable<PatientDoctor> {
    return this.http.get<PatientDoctor>(environment.api.url + endpoint.SalesAnswersApp.patientdoctor + patId)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getPatientDoctor')
      //   }),
      //   catchError(this.handleError('getPatientDoctor', []))
      // );
  }

  getPatientInsurance(patId: string): Observable<PatientInsurance[]> {
    return this.http.get<PatientInsurance[]>(environment.api.url + endpoint.SalesAnswersApp.patientinsurance + patId)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getPatientInsurance')
      //   }),
      //   catchError(this.handleError('getPatientInsurance', []))
      // );
  }

  getPatientDates(patId: string): Observable<PatientDates> {
    return this.http.get<PatientDates>(environment.api.url + endpoint.SalesAnswersApp.patientdates + patId)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getPatientDates')
      //   }),
      //   catchError(this.handleError('getPatientDates', []))
      // );
  }

  getPatientNotes(patId: string): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.getcontactnotes + patId)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientNotes')
        }),
        catchError(this.handleError('getPatientNotes', []))
      );
  }

  saveNote(contactNote: ContactNote) {
    return this.http.post<ContactNote>(environment.api.url + endpoint.SalesAnswersApp.savenote, contactNote);
  }

  saveImpersonate(impersonate: ReferralPortalImpersonate) {
    return this.http.post<ReferralPortalImpersonate>(environment.api.url + endpoint.SalesAnswersApp.impersonate, impersonate);
  }

  getPatientDocuments(patId: string): Observable<PatientDocuments[]> {
    return this.http.get<PatientDocuments[]>(environment.api.url + endpoint.SalesAnswersApp.getdocuments + patId)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getPatientDocuments')
      //   }),
      //   catchError(this.handleError('getPatientDocuments', []))
      // );
  }

  getOrderHistory(patId: string): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.getOrderHistory + patId)
      .pipe(
        tap(_ => {
          // this.log('fetched getOrderHistory')
        }),
        catchError(this.handleError('getOrderHistory', []))
      );
  }

  viewFile(patId: number): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.viewfile + patId)
      .pipe(
        tap(_ => {
          // this.log('fetched viewFile')
        }),
        catchError(this.handleError('viewFile', []))
      );
  }

  sendvisitnotes(patId: string): Observable<any[]> {
    return this.http.post<any[]>(environment.api.url + endpoint.SalesAnswersApp.sendvisitnotes + patId, null)
      .pipe(
        tap(_=> {
          // this.log('fetched sendvisitnotes'+ res)
        }),
        catchError(this.handleError('sendvisitnotes', []))
      );
  }

  sendswo(patId: string): Observable<any[]> {
    return this.http.post<any[]>(environment.api.url + endpoint.SalesAnswersApp.sendswo + patId, null)
      .pipe(
        tap(_ => {
          // this.log('fetched sendswo'+ res)
        }),
        catchError(this.handleError('sendswo', []))
      );
  }

  /*
  // ACCOUNTS
  */

  getClinicalReferralOffices(): Observable<ClinicalReferralOffice[]> {
    return this.http.get<ClinicalReferralOffice[]>(environment.api.url + endpoint.SalesAnswersApp.clinicalreferraloffices)
      .pipe(
        tap(_ => {
          // this.log('fetched getClinicalReferralOffices')
        }),
        catchError(this.handleError('getClinicalReferralOffices', []))
      );
  }

  getPlatinumReferralProgramAccounts(): Observable<PlatinumReferralOffice[]> {
    return this.http.get<PlatinumReferralOffice[]>(environment.api.url + endpoint.SalesAnswersApp.platinumreferralprogramaccounts)
      .pipe(
        tap(_ => {
          // this.log('fetched getPlatinumReferralProgramAccounts')
        }),
        catchError(this.handleError('getPlatinumReferralProgramAccounts', []))
      );
  }

  getReferralPortalAccounts(): Observable<ReferralPortalImpersonate[]> {
    return this.http.get<ReferralPortalImpersonate[]>(environment.api.url + endpoint.SalesAnswersApp.referralportalaccounts)
      .pipe(
        tap(_ => {
          // this.log('fetched getReferralPortalAccounts')
        }),
        catchError(this.handleError('getReferralPortalAccounts', []))
      );
  }

  getPlatinumReferralDetails(refid: string): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.platinumreferraldetails + refid)
      .pipe(
        tap(_ => {
          // this.log('fetched getPlatinumReferralDetails')
        }),
        catchError(this.handleError('getPlatinumReferralDetails', []))
      );
  }

  /*
  // ALERTS
  */

  getPendingPatients(): Observable<PatientDetails[]> {
    return this.http.get<PatientDetails[]>(environment.api.url + endpoint.SalesAnswersApp.pending)
      .pipe(
        tap(_ => {
          // this.log('fetched getPendingPatients')
        }),
        catchError(this.handleError('getPendingPatients', []))
      );
  }

  getInactiveOffices(): Observable<InactiveOfficesDisplay[]> {
  return  this.http.get<InactiveOfficesDisplay[]>(environment.api.url + endpoint.SalesAnswersApp.inactiveoffices)
      .pipe(
        tap(_ => {
          // this.log('fetched getInactiveOffices')
        }),
        catchError(this.handleError('getInactiveOffices', []))
      );
  }

  /*
  // REFERRALS
  */

  getReferralOffices(): Observable<ReferralOfficeName[]> {
    return this.http.get<ReferralOfficeName[]>(environment.api.url + endpoint.SalesAnswersApp.referraloffices)
      .pipe(
        tap(_ => {
          // this.log('fetched getReferralOffices')
        }),
        catchError(this.handleError('getReferralOffices', []))
      );
  }

  getReferralOfficeDetails(referId: string): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.referralofficedetails + referId)
      .pipe(
        tap(_ => {
          // this.log('fetched getReferralOfficeDetails')
        }),
        catchError(this.handleError('getReferralOfficeDetails', []))
      );
  }

  getReferralsByMonth(): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.referralsbymonth)
      .pipe(
        tap(_ => {
          // this.log('fetched getReferralsByMonth')
        }),
        catchError(this.handleError('getReferralsByMonth', []))
      );
  }

  getPatientReferrals12Months(refid: string): Observable<PatientReferral12Month[]> {
    return this.http.get<PatientReferral12Month[]>(environment.api.url + endpoint.SalesAnswersApp.patientreferrals12months + refid)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientReferrals12Monts')
        }),
        catchError(this.handleError('getPatientReferrals12Monts', []))
      );
  }

  getPatientReferrals12MontsStatus(refid: string): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.patientreferrals12monthsstatus + refid)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientReferrals12MontsStatus')
        }),
        catchError(this.handleError('getPatientReferrals12MontsStatus', []))
      );
  }

  saveReferral(referral: ReferralOffice) {
    return this.http.post<ReferralOffice>(environment.api.url + endpoint.SalesAnswersApp.savereferral, referral);
  }

  /*
  // REPORTS
  */

  getActiveCGMPatientByRep(): Observable<ActiveCGMPatients[]> {
    return this.http.get<ActiveCGMPatients[]>(environment.api.url + endpoint.SalesAnswersApp.activecgmpatientsbyrep)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getActiveCGMPatientByRep')
      //   }),
      //   catchError(this.handleError('getActiveCGMPatientByRep', []))
      // );
  }

  getPatientSummaryReport(): Observable<PatientDetails[]> {
    return this.http.get<PatientDetails[]>(environment.api.url + endpoint.SalesAnswersApp.patientsummaryreport)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientSummaryReport')
        }),
        catchError(this.handleError('getPatientSummaryReport', []))
      );
  }

  getPatientSummaryNotActiveReport(): Observable<PatientDetails[]> {
    return this.http.get<PatientDetails[]>(environment.api.url + endpoint.SalesAnswersApp.patientsummarynotactivereport)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientSummaryReport')
        }),
        catchError(this.handleError('getPatientSummaryNotActiveReport', []))
      );
  }

  getPatientsByPhysician(): Observable<PatientSummaryByPhysician[]> {
    return this.http.get<PatientSummaryByPhysician[]>(environment.api.url + endpoint.SalesAnswersApp.getpatientsbyphysician)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientsByPhysician')
        }),
        catchError(this.handleError('getPatientsByPhysician', []))
      );
  }

  getPatientsByCompany(): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.getpatientsbycompany)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientsByCompany')
        }),
        catchError(this.handleError('getPatientsByCompany', []))
      );
  }

  getPatientsByPIStatus(): Observable<PatientPiReport[]> {
    return this.http.get<PatientPiReport[]>(environment.api.url + endpoint.SalesAnswersApp.patientpistatusreport)
      .pipe(
        tap(_ => {
          // this.log('fetched getPatientSummaryReport')
        }),
        catchError(this.handleError('getPatientSummaryNotActiveReport', []))
      );
  }

  getDailyCummulativeReport(): Observable<DailyCummulativeReferralReport[]> {
    return this.http.get<DailyCummulativeReferralReport[]>(environment.api.url + endpoint.SalesAnswersApp.dailycummulativereport)
      // .pipe(
      //   tap(_ => {
      //     // this.log('fetched getDailyCummulativeReport')
      //   }),
      //   catchError(this.handleError('getDailyCummulativeReport', []))
      // );
  }

  getFieldSalesCommissionReport(): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.SalesAnswersApp.fieldsalescommissionreport)
      .pipe(
        tap(_ => {
          // this.log('fetched getFieldSalesCommissionReport')
        }),
        catchError(this.handleError('getFieldSalesCommissionReport', []))
      );
  }

   /*
  // EXPIRING DOCUMENTS
  */

  getExpiringDocuments(): Observable<ExpiringDocument[]> {
    return this.http.get<ExpiringDocument[]>(environment.api.url + endpoint.SalesAnswersApp.getExpiringDocuments)
      .pipe(
        tap(_ => {
          // this.log('fetched getExpiringDocuments')
        }),
        catchError(this.handleError('getExpiringDocuments', []))
      );
  }

  /*
  // LISTENER
  */

  sendRequestToListener(patId: string): Observable<any[]> {
    return this.http.post<any[]>(environment.api.url + endpoint.listener + patId, null)
      .pipe(
        tap(_ => {
          // this.log('fetched sendRequestToListener')
        }),
        catchError(this.handleError('sendRequestToListener', []))
      );
  }


  /*
  // COUNTERS
  */

  // COLUMN 1 - COUNTER 1
  getCGMPatientsShippedToday(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.cgmpatientsshippedtoday)
      .pipe(
        tap(_ => {
          // this.log('fetched getCGMPatientsShippedToday')
        }),
        catchError(this.handleError('getCGMPatientsShippedToday', []))
      );
  }

  // COLUMN 1 - COUNTER 2
  getCGMReferralsEnteredToday(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.cgmreferralsenteredtoday)
      .pipe(
        tap(_ => {
          // this.log('fetched getCGMReferralsEnteredToday')
        }),
        catchError(this.handleError('getCGMReferralsEnteredToday', []))
      );
  }

  // COLUMN 1 - COUNTER 3
  getNewCGMReferralsShippedToday(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.newcgmreferralsshippedtoday)
      .pipe(
        tap(_ => {
          // this.log('fetched getNewCGMReferralsShippedToday')
        }),
        catchError(this.handleError('getNewCGMReferralsShippedToday', []))
      );
  }

  // COLUMN 1 - COUNTER 4
  getPendingCGMPatientReferralsReconciled(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.pendingcgmreferralsreconciled)
      .pipe(
        tap(_ => {
          // this.log('fetched getPendingCGMPatientReferralsReconciled')
        }),
        catchError(this.handleError('getPendingCGMPatientReferralsReconciled', []))
      );
  }

  // COLUMN 2 - COUNTER 1
  getCGMPatientsShippedThisMonth(): Observable<CompanyKPISMonthlyRecord[]> {
    return this.http.get<CompanyKPISMonthlyRecord[]>(environment.api.url + endpoint.dashboard.cgmpatientsshippedthismonth)
      .pipe(
        tap(_ => {
          // this.log('fetched getCGMPatientsShippedThisMonth')
        }),
        catchError(this.handleError('getCGMPatientsShippedThisMonth', []))
      );
  }

  // COLUMN 2 - COUNTER 2
  // DEPRECATED - DELETE NEXT RELEASE
  getNewCGMReferralsShippedThisMonth(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.newcgmreferralsshippedthismonth)
      .pipe(
        tap(_ => {
          //this.log('fetched getNewCGMReferralsShippedThisMonth')
        }),
        catchError(this.handleError('getNewCGMReferralsShippedThisMonth', []))
      );
  }

  // COLUMN 2 - COUNTER 2
  getBillingPerformance(): Observable<CompanyKPISMonthlyRecord[]> {
    return this.http.get<CompanyKPISMonthlyRecord[]>(environment.api.url + endpoint.dashboard.billingperformance)
      .pipe(
        tap(_ => {
          //this.log('fetched getbillingperformance')
        }),
        catchError(this.handleError('getbillingperformance', []))
      );
  }

  // COLUMN 2 - COUNTER 3
  getPendingCGMPatientReferralsReconciledThisMonth(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.pendingcgmreferralsreconciledthismonth)
      .pipe(
        tap(_ => {
          // this.log('fetched getPendingCGMPatientReferralsReconciledThisMonth')
        }),
        catchError(this.handleError('getPendingCGMPatientReferralsReconciledThisMonth', []))
      );
  }

  // COLUMN 2 - COUNTER 4
  getCGMReferralsEnteredThisMonth(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.cgmreferralsenteredthismonth)
      .pipe(
        tap(_ => {
          // this.log('fetched getCGMReferralsEnteredThisMonth')
        }),
        catchError(this.handleError('getCGMReferralsEnteredThisMonth', []))
      );
  }

  // COLUMN 2 - COUNTER 5
  gettotalcgmpatientsconfirmedshipmentthismonth(): Observable<any[]> {
    return this.http.get<any[]>(environment.api.url + endpoint.dashboard.cgmpatientsconfirmedshipmentthismonth)
      .pipe(
        tap(_ => {
          // this.log('fetched gettotalcgmpatientsconfirmedshipmentthismonth')
        }),
        catchError(this.handleError('gettotalcgmpatientsconfirmedshipmentthismonth', []))
      );
  }

  // COLUMN 3 - COUNTER 1
  getCGMTotalActivePatientsThisYear(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.cgmtotalactivecgmpatientsthisyear)
      .pipe(
        tap(_ => {
          // this.log('fetched getCGMTotalActivePatientsThisYear')
        }),
        catchError(this.handleError('getCGMTotalActivePatientsThisYear', []))
      );
  }

  // COLUMN 3 - COUNTER 2
  getTotalPendingCGMReferrals(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.totalpendingcgmreferrals)
      .pipe(
        tap(_ => {
          // this.log('fetched getTotalPendingCGMReferrals')
        }),
        catchError(this.handleError('getTotalPendingCGMReferrals', []))
      );
  }

  // COLUMN 3 - COUNTER 3
  getActiveCMNExpiration14Days(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.activecmnexpiration14days)
      .pipe(
        tap(_ => {
          // this.log('fetched getActiveCMNExpiration14Days')
        }),
        catchError(this.handleError('getActiveCMNExpiration14Days', []))
      );
  }

  // COLUMN 3 - COUNTER 4
  getAverageDaysFromReferralEntryToActiveStatus(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.averagedaysfromreferralentrytoactivestatus)
      .pipe(
        tap(_ => {
          // this.log('fetched getAverageDaysFromReferralEntryToActiveStatus')
        }),
        catchError(this.handleError('getAverageDaysFromReferralEntryToActiveStatus', []))
      );
  }

  // COLUMN 3 - COUNTER 5
  getPercentCGMReferralsTurnedIntoActivePatients(): Observable<CompanyKPISTodayRecord[]> {
    return this.http.get<CompanyKPISTodayRecord[]>(environment.api.url + endpoint.dashboard.percentcgmreferralsturnedintoactivepatients)
      .pipe(
        tap(_ => {
          // this.log('fetched getPercentCGMReferralsTurnedIntoActivePatients')
        }),
        catchError(this.handleError('getPercentCGMReferralsTurnedIntoActivePatients', []))
      );
  }

  // COLUMN 3 - COUNTER 6
  getPatientsUsingAnswersReorderPortal(): Observable<CompanyKPISMonthlyRecord[]> {
    return this.http.get<CompanyKPISMonthlyRecord[]>(environment.api.url + endpoint.dashboard.patientsusinganswersreorderportal)
      .pipe(
        tap(_ => {
          // this.log('fetched getPercentCGMReferralsTurnedIntoActivePatients')
        }),
        catchError(this.handleError('getPatientsUsingAnswersReorderPortal', []))
      );
  }

  // Utilities scanner Document upload
  uploadScannedDoc(imageData: Blob){
    return this.http.post(environment.api.url + endpoint.SalesAnswersApp.upload, toFormData({ filesData: imageData }), {responseType: 'text'})
  }


  /*
  // HANDLE ERRORS
  */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      // TODO: send the error to remote logging infrastructure
      console.error(error); // log to console instead

      // TODO: better job of transforming error for user consumption
      this.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  /** Log a HeroService message with the MessageService */
  private log(message: string) {
    //console.log(message);
  }
}
