import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exinterpol } from './exinterpol';

describe('Exinterpol', () => {
  let component: Exinterpol;
  let fixture: ComponentFixture<Exinterpol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exinterpol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Exinterpol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
