import { Injectable } from '@angular/core';

import { Product, CartItem } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: CartItem[] = [];

  getItems(): CartItem[] {

    return this.items;

  }

  addToCart(product: Product): void {

    const foundItem = this.items.find(
      item => item.product.id === product.id
    );

    if (foundItem) {

      foundItem.quantity++;

    } else {

      this.items.push({
        product: product,
        quantity: 1
      });

    }

  }

  increaseQuantity(id: string): void {

    const item = this.items.find(
      x => x.product.id === id
    );

    if (item) {
      item.quantity++;
    }

  }

  decreaseQuantity(id: string): void {

    const item = this.items.find(
      x => x.product.id === id
    );

    if (item && item.quantity > 1) {
      item.quantity--;
    }

  }

  removeItem(id: string): void {

    this.items = this.items.filter(
      x => x.product.id !== id
    );

  }

  getTotal(): number {

    let total = 0;

    for (const item of this.items) {

      total += item.product.price * item.quantity;

    }

    return total;

  }

  clearCart(): void {

    this.items = [];

  }

}