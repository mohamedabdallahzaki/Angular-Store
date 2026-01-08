import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { errorInterceptor } from '../shared/interceptors/error.interceptor';
import { loadingInterceptor } from '../shared/interceptors/loading.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    importProvidersFrom(CarouselModule.forRoot()),
    provideHttpClient(
      withInterceptors([errorInterceptor, loadingInterceptor])
    )
  ]
};
