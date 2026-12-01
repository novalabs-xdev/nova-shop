import { Component, input } from '@angular/core';
import { ProductModel } from '../product-model';


@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  produit = input.required<ProductModel>();

  protected onEdit(id: number) {
    console.log(id);
  }
}
