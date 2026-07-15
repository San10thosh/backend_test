import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingLandingComponent } from './pricing-landing.component';

describe('PricingLandingComponent', () => {
  let component: PricingLandingComponent;
  let fixture: ComponentFixture<PricingLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PricingLandingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PricingLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
