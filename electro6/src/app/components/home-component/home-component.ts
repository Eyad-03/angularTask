import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent implements OnInit {

  productService = inject(ProductService);

  products: Product[] = [];

  totalProducts: number = 0;

  availableProducts: number = 0;

  ngOnInit(): void {

    this.products = this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount()
      .subscribe(data => {

        this.totalProducts = data.totalProducts;

        this.availableProducts = data.availableProducts;

      });

  }

}