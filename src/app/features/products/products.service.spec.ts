import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_URL, ProductsService } from './products.service';
import { Product } from './product.model';

describe('ProductsService', () => {
  let service: ProductsService;
  let httpMock: HttpTestingController;

  const sample: Product = { id: 1, title: 'A', price: 10, category: 'X', stock: 1 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list products', () => {
    service.list().subscribe((data) => expect(data.length).toBe(2));
    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush([sample, { ...sample, id: 2, title: 'B' }]);
  });

  it('should get one product by id', () => {
    service.get(1).subscribe((p) => expect(p.title).toBe('A'));
    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(sample);
  });

  it('should create a product (POST)', () => {
    const { id, ...body } = sample;
    service.create(body).subscribe((p) => expect(p.id).toBe(1));
    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);
    req.flush(sample);
  });

  it('should update a product (PUT)', () => {
    service.update(1, sample).subscribe();
    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(sample);
  });

  it('should delete a product (DELETE)', () => {
    service.delete(1).subscribe();
    const req = httpMock.expectOne(`${API_URL}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
