import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideMessaging, getMessaging } from '@angular/fire/messaging';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { authInterceptor } from './core/interceptors/auth.interceptor';


import { routes } from './app.routes';


const firebaseConfig = {
  apiKey: "AIzaSyAQ9rJAuiMIlHxo5qQuvV9gMsozML4-Bi8",
  authDomain: "sipgi-c6192.firebaseapp.com",
  projectId: "sipgi-c6192",
  messagingSenderId: "583406730931",
  appId: "1:583406730931:web:ccac6303b1e9be96a4bac6"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    ),
    importProvidersFrom(FormsModule),

    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideMessaging(() => getMessaging())
  ]
};
