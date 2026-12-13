import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Merchant, MerchantForm } from './merchant.model';
import { environment } from '../../environments/environment';
import { AuthService } from '../auth/auth';

@Service()
export class MerchantsService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  //--------------- HTTP GET ---------------
  getMerchants = httpResource<Merchant[]>(() => {
    if (!this.authService.userId()) return;
    return `${environment.apiUrl}/merchants`;
  });
  //--------------- HTTP GET ---------------

  //--------------- HTTP POST ---------------
  postMerchant(newMerchant: MerchantForm) {
    return this.http.post<Merchant>(`${environment.apiUrl}/merchants`, newMerchant);
  }
  //--------------- HTTP POST ---------------
}
