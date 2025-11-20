import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrinhoServiceComponent } from './carrinho-service.component';

describe('CarrinhoServiceComponent', () => {
  let component: CarrinhoServiceComponent;
  let fixture: ComponentFixture<CarrinhoServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrinhoServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrinhoServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
