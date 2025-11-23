import { Component, inject } from '@angular/core';
import { Api } from '../_services/api';
import { ProductCard } from '../shared/product-card/product-card';
import { Product } from '../_models/product';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCard, NgFor],
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
export class Products {
  api = inject(Api);
  data: Product[] = [];
  generes: Set<string> = new Set<string>();

  ngOnInit() {
    this.api.getProducts().subscribe({
      next: (res) => {
        this.data = res ?? [];
        this.data.map(item => this.generes.add(item.category));
      },
      error: (err) => {
        this.data = [];
      },
    });

    console.log('generes:', this.generes);
  }
}
