import { Component, inject, OnInit, signal } from '@angular/core';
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
  private readonly productService = inject(ProductService);

  protected readonly produits = signal<ProductModel[]>([]);

  ngOnInit(): void {
    this.produits.set(this.productService.getAllProducts());
  }
}
