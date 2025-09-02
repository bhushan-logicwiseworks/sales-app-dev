import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';
import { MenuPage } from '../menu/menu.page';
import { AlertsPage } from '../alerts/alertspage/alerts.page';
import { FavoritesPage } from '../favorites/favorites.page';

export const tabsRoutes: Routes = [
  {
    path: 'tabs', component: TabsPage, children: [
      { path: 'menu',
        component: MenuPage
      },
      { path: 'alerts',
        component: AlertsPage
      },
      { path: 'favorites',
        component: FavoritesPage
      },
      { path: 'settings',
        loadChildren: () => import('../setting-module/settings/settings-routes').then(r =>r.settingsRoutes)
      }
    ]
  }
];
