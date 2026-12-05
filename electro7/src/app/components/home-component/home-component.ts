import { Component, inject } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {

products:Product[]=[]

productService = inject(ProductService)

ngOnInit():void
{
this.products = this.productService.getProducts()
}


get availableCount():number
{
  return this.products.filter(p=>p.isAvailable).length
}


get discountedCount():number
{
  return this.products.filter(p=>p.discount>0).length
}


}
