import { Component, inject, OnInit, signal } from '@angular/core';
import { Card } from '../product/card/card';
import { ListCards } from '../product/list-cards/list-cards';
import { ProductModel } from '../product/product-model';
import { ProductService } from '../product/product-service';

@Component({
  imports: [ListCards],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  productService = inject(ProductService);

  // reponseApi = signal<{ produits: ProductModel[] }>;
  reponseApi = {
    produits : [
      {
        id: 0,
        imageUrl: '',
        name: '',
        price: 0,
        reference: '',
        status: '',
        stock: 0
      }
    ]
  }
  

  ngOnInit(): void {
    this.reponseApi.produits = this.productService.getAllProducts();
  }
}
