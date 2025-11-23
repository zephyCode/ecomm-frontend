import { Component, Input } from '@angular/core';
import { Product } from '../../_models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
})
export class ProductCard {
  @Input() data!: Product;
}
