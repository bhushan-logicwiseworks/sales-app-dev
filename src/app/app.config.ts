import { ApplicationConfig, importProvidersFrom, isDevMode, provideZoneChangeDetection } from "@angular/core";
import { BrowserModule, provideClientHydration, withEventReplay } from "@angular/platform-browser";
import { StoreDevtoolsModule } from "@ngrx/store-devtools";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { IonApp, IonRouterOutlet } from "@ionic/angular";
import { provideRouter, RouteReuseStrategy } from "@angular/router";
import { getFirestore, provideFirestore } from "@angular/fire/firestore";
import { getApp, initializeApp, provideFirebaseApp } from "@angular/fire/app";
import { getAuth, indexedDBLocalPersistence, initializeAuth, provideAuth } from "@angular/fire/auth";
import { Capacitor } from "@capacitor/core";
import { IonicRouteStrategy, provideIonicAngular } from "@ionic/angular/standalone";
import { IonicStorageModule } from "@ionic/storage-angular";
import { AuthGuardModule } from "@angular/fire/auth-guard";
import { AngularFireStorageModule } from "@angular/fire/compat/storage";
import { TokenInterceptor } from "./interceptors/token.interceptor";
import { environment } from "src/environments/environment";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { routes } from "./app.routes";

export function setTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideClientHydration(withEventReplay()),
        importProvidersFrom(BrowserModule, IonicStorageModule.forRoot(), AuthGuardModule, AngularFireStorageModule, 
        // AngularFireAuthGuardModule,
        StoreDevtoolsModule.instrument({
            maxAge: 25,
            logOnly: !isDevMode(),
            connectInZone: true,
        }), TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: setTranslateLoader,
                deps: [HttpClient],
            },
        }), IonApp, IonRouterOutlet),
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true },
        provideHttpClient(withInterceptorsFromDi()),
        provideFirestore(() => getFirestore()),
        provideFirebaseApp(() => initializeApp(environment.firebase)),
        provideAuth(() => {
            if (Capacitor.isNativePlatform()) {
                return initializeAuth(getApp(), {
                    persistence: indexedDBLocalPersistence
                });
            }
            {
                return getAuth();
            }
        }),
        provideIonicAngular({ mode: 'ios' })
    ]
}