import { Injectable, inject } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { EMPTY, Observable, from, throwError } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { AuthStore } from '../pages/store/auth.store';
import { PROJECT_ROUTES } from '../constants/routes.constants';
import { AlertControllerService } from '../service/alert.service';
import { _, TranslateService } from '@ngx-translate/core';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  readonly store = inject(AuthStore);
  translate = inject(TranslateService);

  constructor(
    public router: Router,
    public authService: AuthService,
    public alertControllerService:AlertControllerService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token = this.authService.accessToken;
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: 'Bearer ' + token,
        },
      });
    }

    return next.handle(request).pipe(
      map((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
        }
        return event;
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 0) {
          return this.handleTokenExpiration(0,request, next);
        } else if (error.status === 401) {
          return this.handleTokenExpiration(0,request, next);
        }
        return throwError(error);
      })
    );
  }

  private handleTokenExpiration(
    retryCount: number = 0,
    request: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return from(this.authService.refreshToken()).pipe(
      switchMap((token: string | null) => {
        if (token) {
          localStorage.setItem('accessToken', token);
          // If token is refreshed successfully, clone the request with the new token
          request = request.clone({
            setHeaders: {
              Authorization: 'Bearer ' + token,
            },
          });
          // Retry the request with the new token
          return next.handle(request);
        } else {
          // If token refresh failed, logout user and redirect to login page
          if (retryCount < 5) {
            return this.handleTokenExpiration(retryCount + 1,request, next);
          } else {
            this.store.logout();
            this.router.navigateByUrl(PROJECT_ROUTES.LOGIN);
            // Return an empty observable since we are already handling the error
            return EMPTY;
          }
        }
      }),
      catchError((error) => {
        // Handle any error during token refresh
        if (error.status === 0) {
          this.alertControllerService.ValidationAlert(
            this.translate.instant(_('DASHBOARD_COMPANY_KPIS_ACCESS')),
            ''
          )
        } else {
          console.error('Token refresh error:', error);
          this.store.logout();
          this.router.navigateByUrl(PROJECT_ROUTES.LOGIN);
        }
        return EMPTY;
      })
    );
  }
}
