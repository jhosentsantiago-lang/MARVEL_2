import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroesServicesComponent } from './heroes-services.component';

describe('HeroesServicesComponent', () => {
  let component: HeroesServicesComponent;
  let fixture: ComponentFixture<HeroesServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeroesServicesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeroesServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
