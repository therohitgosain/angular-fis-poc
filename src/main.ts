import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

// Modern Angular 21 Bootstrapping (No AppModule required!)
bootstrapApplication(App).catch((err) => console.error(err));