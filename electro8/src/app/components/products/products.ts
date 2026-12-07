import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class ProductsComponent {


  constructor(private productService:ProductService,private cartService:CartService){}

  products:Product[] = []

  filteredProducts: Product[] = [];

  categories: string[] = [
    'All',
    'laptops',
    'smartphones',
    'tablets',
    'headphones',
    'cameras',
    'monitors'
  ];

  ngOnInit()
  {
    this.productService.getProducts().subscribe({
      next:(data) =>
      {
        this.products = data

        this.filteredProducts = data


      },

      error:(err)=>
      {
        console.log(err)
      }

    })
  }


  filterProducts(category:string)
  {

    if(category=="All")
    {
      this.filteredProducts = this.products
    }


    this.filteredProducts = this.products.filter(p=>p.category==category)

  }


  getDiscountedPrice(product: Product): number {

    return product.price -
      (product.price * product.discountPercentage / 100);

  }
  addToCart(product: Product): void {

    this.cartService.addToCart(product);

    alert('Product added to cart!');

  }

}
