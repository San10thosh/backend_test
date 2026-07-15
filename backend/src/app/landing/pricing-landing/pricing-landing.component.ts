import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FadeInDirective } from '../fade-in.directive';

@Component({
  selector: 'app-pricing-landing',
  imports: [CommonModule, FadeInDirective],
  templateUrl: './pricing-landing.component.html',
  styleUrls: ['./pricing-landing.component.scss']
})
export class PricingLandingComponent {
  billingType: 'individual' | 'enterprise' = 'individual';

  constructor(private router: Router) {}

  setBillingType(type: 'individual' | 'enterprise') {
    this.billingType = type;
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
