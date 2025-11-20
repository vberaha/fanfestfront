import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExplorarcatalogoComponent } from './explorarcatalogo.component';

describe('ExplorarcatalogoComponent', () => {
  let component: ExplorarcatalogoComponent;
  let fixture: ComponentFixture<ExplorarcatalogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExplorarcatalogoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExplorarcatalogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
