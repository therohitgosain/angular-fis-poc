import { TestBed } from '@angular/core/testing';

import { FisConfigService } from './fis-config';

describe('FisConfig', () => {
  let service: FisConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FisConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
