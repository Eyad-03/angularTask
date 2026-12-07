import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order'; 

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
  standalone: false
})
export class CheckoutComponent {

  customerName = '';

  email = '';

  phone = '';

  address = '';

  loading = false;

  errorMessage = '';

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  submitOrder(): void {

    const items = this.cartService.getItems();

    if (items.length === 0) {
      this.errorMessage = 'Your cart is empty';
      return;
    }

    this.loading = true;

    const products = items.map(item => ({

      id: item.product.id,

      title: item.product.title,

      price: item.product.price,

      quantity: item.quantity

    }));

    const orderData = {

      customerName: this.customerName,

      email: this.email,

      phone: this.phone,

      address: this.address,

      items: JSON.stringify(products),

      total: this.cartService.getTotal()

    };

    this.orderService.placeOrder(orderData).subscribe({

      next: (response) => {

        const orderInfo = {

          orderId: response.id,

          customerName: this.customerName,

          email: this.email,

          phone: this.phone,

          address: this.address,

          items: products,

          total: this.cartService.getTotal()

        };

        this.cartService.clearCart();

        this.router.navigate(
          ['/confirmation'],
          {
            state: { order: orderInfo }
          }
        );

      },

      error: (error) => {

        console.log(error);

        this.errorMessage = 'Order failed';

        this.loading = false;

      }

    });

  }

}