import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { inject } from '@angular/core'; // Removed unnecessary import
import { AuthService } from 'src/app/service/auth.service';
import { User } from 'src/app/interfaces/user.interface';
import { LoadingService } from 'src/app/service/loading.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular/standalone';
import { PROJECT_ROUTES } from '../../constants/routes.constants';
import { _, TranslateService } from '@ngx-translate/core';
import { AlertControllerService } from 'src/app/service/alert.service';
import { lastValueFrom } from 'rxjs';

type AuthState = {
    user: User | null;
    isLoading: boolean;
    error: string | null;
};

const initialState: AuthState = {
    user: null as User | null,
    isLoading: false,
    error: null,
};

export const AuthStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods(
        (
            store,
            authService = inject(AuthService),
            loadingService = inject(LoadingService),
            router = inject(Router),
            alertControllerService = inject(AlertControllerService),
            translate = inject(TranslateService)
        ) => ({
            async getUser() {
                await loadingService.showLoader();
                patchState(store, { isLoading: true });
                try {
                    const user = await authService.getUser();
                    await loadingService.hideLoader();
                    patchState(store, { user, isLoading: false });
                } catch (error: any) {
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('USERNOTFOUND_ERROR_TITLE')),
                        translate.instant(_('USERNOTFOUND_ERROR'))
                    );
                    await loadingService.hideLoader();
                    patchState(store, { isLoading: false });
                }
            },

            async signIn(email: string, password: string) {
                await loadingService.showLoader();
                patchState(store, { isLoading: true, error: null }); // Clear any previous errors
                try {
                    const user: User = await authService.login(email, password);
                    patchState(store, { user, isLoading: false, error: null });
                    router.navigate([PROJECT_ROUTES.TABS]);
                } catch (error: any) {
                    const errorMessage = error.message;
                    await loadingService.hideLoader();
                    patchState(store, { error: errorMessage, isLoading: false });
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('LOGIN_ERROR_TITLE')),
                        translate.instant(_('LOGIN_ERROR'))
                    );
                } finally {
                    await loadingService.hideLoader();
                }
            },

            async getAnnoucement() {
                patchState(store, { isLoading: true });
                try {
                    await loadingService.showLoader();
                    await lastValueFrom(authService.getAnnouncement());
                    await loadingService.hideLoader();
                    patchState(store, { isLoading: false });
                } catch (error: any) {
                    loadingService.hideLoader();
                    patchState(store, { isLoading: false });
                }
            },

            async resetPassword(email: string) {
                patchState(store, { isLoading: true });
                try {
                    await loadingService.showLoader();
                    await authService.resetPassword(email);
                    await loadingService.hideLoader();
                    patchState(store, { isLoading: false });
                } catch (error: any) {
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('FORGOTPASSWORD_ERROR_TITLE')),
                        translate.instant(_('FORGOTPASSWORD_ERROR'))
                    );
                    await loadingService.hideLoader();
                    patchState(store, { isLoading: false });
                }
            },

            async logout() {
                patchState(store, { isLoading: true });
                try {
                    await loadingService.showLoader();
                    await authService.logout();
                    await loadingService.hideLoader();
                    patchState(store, { user: null, isLoading: false });
                    localStorage.removeItem('accessToken');
                    router.navigate([PROJECT_ROUTES.LOGIN]);
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('LOGOUT_SUCCESS_TITLE')),
                        translate.instant(_('LOGOUT_SUCCESS'))
                    );
                } catch (error: any) {
                    await loadingService.hideLoader();
                    await alertControllerService.ValidationAlert(
                        translate.instant(_('LOGOUT_ERROR_TITLE')),
                        translate.instant(_('LOGOUT_ERROR'))
                    );
                    patchState(store, { isLoading: false });
                }
            },
        })
    )
);
