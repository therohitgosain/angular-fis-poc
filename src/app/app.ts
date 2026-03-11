import { Component, inject } from '@angular/core';
import { FisConfigService } from './fis-config-sdk/fis-config'; 
import { toSignal } from '@angular/core/rxjs-interop'; 
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App {
  private readonly configSdk = inject(FisConfigService);

  private readonly appCredentials = {
    ldClientId: 'fis-prod-client-id-98765'
  };

  private readonly flagObservable$ = this.configSdk.getBooleanConfig(
    'enable-new-dashboard', 
    this.appCredentials, 
    false
  );

  showNewDashboard = toSignal(this.flagObservable$);
}