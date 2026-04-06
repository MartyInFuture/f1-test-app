import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter } from '@angular/router';
import { withPreloading } from '@angular/router';

import { provideMaterialConfig } from '../core/configs/material.config';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideMaterialConfig(),
  ],
};
