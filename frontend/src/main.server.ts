import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { Dashboard } from './app/dashboard';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(Dashboard, config, context);

export default bootstrap;
