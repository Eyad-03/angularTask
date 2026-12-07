import { Component } from '@angular/core';
import { ProductService } from '../../services/product';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetailsComponent {

  product?:Product

constructor(private productService:ProductService,private route:ActivatedRoute,private cartService:CartService){}

ngOnInit()
{
  const id = this.route.snapshot.paramMap.get("id")

  if(id)
  {

   this.productService.getProductById(id).subscribe({

    next:(data)=>
    {
      this.product = data
    },

    error:(err)=>
    {
      console.error(err)
    }


  })
}

}

  addToCart(): void {

    if (this.product) {

      this.cartService.addToCart(this.product);

      alert('Added to cart!');

    }

  }

}
