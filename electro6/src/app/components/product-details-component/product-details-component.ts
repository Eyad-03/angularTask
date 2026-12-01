import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-details-component',
  standalone: false,
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent {

  route = inject(ActivatedRoute);

  productService = inject(ProductService)

  product?: Product;


  ngOnInit()
  {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    this.product = this.productService.getProductById(id);

  }



}
