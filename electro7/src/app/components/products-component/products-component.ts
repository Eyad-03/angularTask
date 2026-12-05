import { Component, inject } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-products-component',
  standalone: false,
  styleUrl: './products-component.css',
  templateUrl: './products-component.html',
})
export class ProductsComponent {


products : Product[] = []


productService = inject(ProductService)

ngOnInit():void
{
  this.products = this.productService.getProducts()
}






}
