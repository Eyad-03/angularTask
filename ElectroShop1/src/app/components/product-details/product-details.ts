import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ActivatedRoute,Router } from '@angular/router';
import { products } from '../../models/products-data';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  product?: Product;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = products.find(p => p.id === id);

  }

  goBack(): void {
    this.router.navigate(['/products']);
  }


}
