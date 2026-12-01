import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product',
  standalone: false,
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class ProductsComponent {

  productService = inject(ProductService)

  products:Product[] = []

    ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.productService.getProductsObservable()
      .subscribe(data => {
        this.products = data;
      });

  }


    deleteProduct(id: number): void {

    this.productService.deleteProduct(id);

    this.loadProducts();

  }




}
