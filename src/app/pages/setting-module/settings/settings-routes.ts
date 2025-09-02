import { Routes } from '@angular/router';

import { SettingsPage } from './settings.page';
import { PickLanguagePage } from '../pick-language/pick-language.page';
import { PickAnimationPage } from '../pick-animation/pick-animation.page';
import { BiometricGuardPage } from '../biometric-guard/biometric-guard.page';

export const settingsRoutes: Routes = [
  {
    path: '',
    component: SettingsPage
  },
  {
    path: 'pick-language',
    component: PickLanguagePage
  },
  {
    path: 'pick-animation',
    component: PickAnimationPage
  },
  {
    path: 'biometric-guard',
    component: BiometricGuardPage
  },
];
