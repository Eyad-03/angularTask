import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product-component.html',
  styleUrl: './add-product-component.css'
})
export class AddProductComponent {

  productService = inject(ProductService);

  router = inject(Router);

  name: string = '';

  description: string = '';

  price: number = 0;

  category: string = '';

  image: string = '';

  isAvailable: boolean = true;

  discount: number = 0;

  addProduct(): void {

    const product: Product = {

      id: Math.max(0, ...this.productService.getProducts().map(p => p.id)) + 1,

      name: this.name,

      description: this.description,

      price: this.price,

      category: this.category,

      image: this.image,

      isAvailable: this.isAvailable,

      discount: this.discount

    };

    this.productService.addProduct(product);

    this.router.navigate(['/products']);

  }

}