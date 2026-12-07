import { Component, OnInit } from '@angular/core';

import { CartItem } from '../../models/product';
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
  standalone: false
})
export class CartComponent implements OnInit {

  items: CartItem[] = [];

  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {

    this.refreshCart();

  }

  refreshCart(): void {

    this.items = this.cartService.getItems();

    this.total = this.cartService.getTotal();

  }

  increase(id: string): void {

    this.cartService.increaseQuantity(id);

    this.refreshCart();

  }

  decrease(id: string): void {

    this.cartService.decreaseQuantity(id);

    this.refreshCart();

  }

  remove(id: string): void {

    this.cartService.removeItem(id);

    this.refreshCart();

  }

}