import { Component, input } from '@angular/core';
import { Card } from '../card/card';
import { ProductModel } from '../product-model';


@Component({
  imports: [Card],
  selector: 'app-list-cards',
  styleUrl: './list-cards.css',
  templateUrl: './list-cards.html',
})
export class ListCards {
  produits = input.required<ProductModel[]>();
}
