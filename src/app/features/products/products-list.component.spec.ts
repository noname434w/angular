import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ProductsListComponent } from './products-list.component';
import { API_URL } from './products.service';
import { Product } from './product.model';

const mk = (id: number, category: string): Product => ({
  id, title: `Item ${id}`, price: id * 100, category, stock: id,
});

describe('ProductsListComponent', () => {
  let fixture: ComponentFixture<ProductsListComponent>;
  let component: ProductsListComponent;
  let httpMock: HttpTestingController;

  // 7 товарів: 4 "A" та 3 "B"
  const data = [mk(1, 'A'), mk(2, 'A'), mk(3, 'B'), mk(4, 'A'), mk(5, 'B'), mk(6, 'A'), mk(7, 'B')];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ProductsListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    fixture = TestBed.createComponent(ProductsListComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges(); // ngOnInit → запит
    httpMock.expectOne(API_URL).flush(data);
    fixture.detectChanges();
  });

  afterEach(() => httpMock.verify());

  it('should load products into the signal and stop loading', () => {
    expect(component.products().length).toBe(7);
    expect(component.loading()).toBeFalse();
  });

  it('should compute unique sorted categories', () => {
    expect(component.categories()).toEqual(['A', 'B']);
  });

  it('should paginate (5 per page)', () => {
    expect(component.totalPages()).toBe(2);
    expect(component.pagedProducts().length).toBe(5);
    component.goTo(2);
    expect(component.pagedProducts().length).toBe(2);
  });

  it('should filter by category and reset page to 1', () => {
    component.goTo(2);
    component.onCategoryChange('B');
    expect(component.filteredProducts().length).toBe(3);
    expect(component.currentPage()).toBe(1);
    expect(component.totalPages()).toBe(1);
  });

  it('should render one card per product on the page', () => {
    const items = fixture.nativeElement.querySelectorAll('.product-card');
    expect(items.length).toBe(5);
  });

  it('trackById should return item id', () => {
    expect(component.trackById(0, mk(42, 'A'))).toBe(42);
  });
});
