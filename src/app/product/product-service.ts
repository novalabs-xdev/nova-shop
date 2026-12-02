import { Service } from '@angular/core';
import { ProductModel } from './product-model';

// D : Dependency Injection (IoC)
@Service()
export class ProductService {
    
  getAllProducts(): ProductModel[] {
    return [
      {
        id: 1,
        name: 'Gourde isotherme',
        status: 'actif',
        reference: 'GOU-001',
        price: 12500,
        stock: 28,
        imageUrl:
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop',
      },
      {
        id: 2,
        name: 'Test2',
        status: 'actif',
        reference: 'GOU-002',
        price: 13500,
        stock: 28,
        imageUrl:
          'https://images.unsplash.com/photo-1602143407152-7111542de6e8?q=80&w=600&auto=format&fit=crop',
      },
      {
        id: 3,
        name: 'Test3',
        status: 'actif',
        reference: 'GOU-003',
        price: 13500,
        stock: 28,
        imageUrl:
          'https://images.unsplash.com/photo-1602143407153-7111542de6e8?q=80&w=600&auto=format&fit=crop',
      },
    ];
  }
}
