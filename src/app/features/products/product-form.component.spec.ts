import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ProductFormComponent, notOnlyDigits } from './product-form.component';
import { FormControl } from '@angular/forms';

describe('ProductFormComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
  });

  it('form is invalid when empty and valid when filled', () => {
    const c = TestBed.createComponent(ProductFormComponent).componentInstance;
    expect(c.form.valid).toBeFalse();
    c.form.setValue({ title: 'Mouse', price: 800, category: 'Peripherals', stock: 3 });
    expect(c.form.valid).toBeTrue();
  });

  it('price must be >= 1', () => {
    const c = TestBed.createComponent(ProductFormComponent).componentInstance;
    c.form.controls.price.setValue(0);
    expect(c.form.controls.price.hasError('min')).toBeTrue();
  });

  it('custom validator rejects digits-only titles', () => {
    expect(notOnlyDigits(new FormControl('12345'))).toEqual({ onlyDigits: true });
    expect(notOnlyDigits(new FormControl('Mouse 2'))).toBeNull();
  });
});
