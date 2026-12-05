import { Component, inject } from '@angular/core';
import { Product } from '../../models/product.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

product?:Product;

route = inject(ActivatedRoute)
router = inject(Router)
productService = inject(ProductService)


ngOnInit()
{
 const id = Number(this.route.snapshot.paramMap.get('id'))

 this.product = this.productService.getProductById(id);
}


  get finalPrice(): number {
    if (!this.product) {
      return 0;
    }

    return this.product.price -
      (this.product.price * this.product.discount);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }




}
