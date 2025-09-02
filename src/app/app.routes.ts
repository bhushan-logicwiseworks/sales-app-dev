import { NgModule } from '@angular/core';
import {
  AuthGuard,
  redirectUnauthorizedTo,
  redirectLoggedInTo,
} from '@angular/fire/auth-guard';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { PROJECT_ROUTES } from './constants/routes.constants';

const redirectUnauthorizedToLogin = () =>
  redirectUnauthorizedTo([PROJECT_ROUTES.LOGIN]);
const redirectLoggedInToMenu = () => redirectLoggedInTo([PROJECT_ROUTES.TABS]);

export const routes: Routes = [
  {
    path: 'splash-screen',
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectLoggedInToMenu },
    loadComponent: () =>
      import('./pages/splash-screen/splash-screen.page').then(
        (c) => c.SplashScreenPage 
      ),
  },
  {
    path: '',
    redirectTo: 'splash-screen',
    pathMatch: 'full',
  },
  {
    path: 'login',
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectLoggedInToMenu },
    loadComponent: () =>
      import('./pages/login/login.page').then((c) => c.LoginPage),
  },
  {
    path: 'app',
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin },
    loadChildren: () => import('./pages/tabs/tabs-routes').then(r => r.tabsRoutes)
  },
  {
    path: 'submenu/:catId',
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectUnauthorizedToLogin,
      ...PROJECT_ROUTES.SUBMENU.LIST.config
    },
    loadChildren: () =>
      import('./pages/submenu/submenu-routes').then((m) => m.submenuRoutes),
  },
  {
    path: 'inactiveoffice',
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin,
      ...PROJECT_ROUTES.INACTIVEOFFICE.LIST.config
    },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/alerts/inactive-office/inactive-office.page').then(m => m.InactiveofficePage)
      },
      {
        path: ':officeId',
        data: {
          ...PROJECT_ROUTES.INACTIVEOFFICE.LIST.config
        },
        loadComponent: () =>
          import('./pages/alerts/inactive-office-details/inactive-office-details.page')
            .then(m => m.InactiveofficedetailsPage)
      }
    ]
  },
  {
    path: 'patients',
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin ,
      ...PROJECT_ROUTES.PATIENTS.LIST.config
    },
    loadChildren: () => import('./pages/patient-center/patients/patients-routes').then( m => m.patientsRoutes)
  },
  {
    path: 'contact-note',
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin ,
      ...PROJECT_ROUTES.SUBMENU.LIST.config
    },
    loadComponent: () => import('./pages/contact-note/contact-note.page').then( c => c.ContactNotePage)
  },

  {
    path: 'show-pdf',
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin ,
      ...PROJECT_ROUTES.SUBMENU.LIST.config
    },
    loadComponent: () => import('./pages/show-pdf/show-pdf.page').then( c => c.ShowPdfPage)

  },
  {
    path: 'global-ion-chip-patient-category',
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin ,
      ...PROJECT_ROUTES.SUBMENU.LIST.config
    },
    loadComponent: () => import('./pages/global-ion-chip-patient-category/global-ion-chip-patient-category.page').then( c => c.GlobalIonChipPatientCategoryPage)
  },

];

// @NgModule({
//   imports: [
//     RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
//   ],
//   exports: [RouterModule],
// })
// export class AppRoutingModule {}
