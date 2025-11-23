import { Component, inject } from '@angular/core';
import { Header } from "../shared/header/header";
import { ProductCard } from "../shared/product-card/product-card";
import { Api } from '../_services/api';

@Component({
  selector: 'app-home',
  imports: [Header, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
}
