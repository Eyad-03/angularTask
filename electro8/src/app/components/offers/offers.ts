import { Component, OnInit } from '@angular/core';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product'; 
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-offers',
  templateUrl: './offers.html',
  styleUrls: ['./offers.css'],
  standalone: false
})
export class OffersComponent implements OnInit {

  offers: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    this.productService.getProducts().subscribe(data => {

      this.offers = data.filter(
        p => p.discountPercentage > 0
      );

    });

  }

  addToCart(product: Product): void {

    this.cartService.addToCart(product);

    alert('Added to cart!');

  }

  discountedPrice(product: Product): number {

    return product.price -
      (product.price * product.discountPercentage / 100);

  }

}