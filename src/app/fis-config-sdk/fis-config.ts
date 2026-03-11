import { Injectable, inject } from '@angular/core';
import { OpenFeature, InMemoryProvider, FeatureFlagService } from '@openfeature/angular-sdk';
import { Observable, from } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FisConfigService {
  
  private readonly featureFlagService = inject(FeatureFlagService);

  getBooleanConfig(key: string, credentials: { ldClientId: string }, defaultValue: boolean = false): Observable<boolean> {
    return from(this.mockBackendConnection(credentials.ldClientId)).pipe(
      
      switchMap(() => this.featureFlagService.getBooleanDetails(key, defaultValue, undefined, {
        updateOnConfigurationChanged: true
      })),

      map(details => details.value)
    );
  }

  private async mockBackendConnection(clientId: string): Promise<void> {
    console.log(`[FIS SDK] Authenticating with backend using token: ${clientId}...`);

    ///
    
    const dummyResponse = {
      "enable-new-dashboard": {
        variants: { "on": true, "off": false },
        defaultVariant: "off", 
        disabled: false
      }
    };

    const mockProvider = new InMemoryProvider(dummyResponse);
    await OpenFeature.setProviderAndWait(mockProvider);
  }
}