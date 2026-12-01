import { Service } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Service()
export class ProductService {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'HP Laptop',
      price: 1000,
      category: 'Electronics',
      image: 'https://placehold.co/300x200',
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: 'Mouse',
      description: 'Wireless Mouse',
      price: 25,
      category: 'Accessories',
      image: 'https://placehold.co/300x200',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Keyboard',
      description: 'Mechanical Keyboard',
      price: 60,
      category: 'Accessories',
      image: 'https://placehold.co/300x200',
      isAvailable: false,
      discount: 15
    },
    {
      id: 4,
      name: 'Monitor',
      description: 'Samsung Monitor',
      price: 300,
      category: 'Electronics',
      image: 'https://placehold.co/300x200',
      isAvailable: true,
      discount: 5
    },
    {
      id: 5,
      name: 'Headphones',
      description: 'Gaming Headphones',
      price: 80,
      category: 'Accessories',
      image: 'https://placehold.co/300x200',
      isAvailable: true,
      discount: 20
    },
    {
      id: 6,
      name: 'Phone',
      description: 'Samsung Phone',
      price: 700,
      category: 'Electronics',
      image: 'https://placehold.co/300x200',
      isAvailable: false,
      discount: 0
    },
    {
      id: 7,
      name: 'Tablet',
      description: 'Apple Tablet',
      price: 500,
      category: 'Electronics',
      image: 'https://placehold.co/300x200',
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Charger',
      description: 'Fast Charger',
      price: 20,
      category: 'Accessories',
      image: 'https://placehold.co/300x200',
      isAvailable: false,
      discount: 0
    }
  ];

  getProducts()
  {
    return this.products
  }

  getProductById(id:number)
  {
    return this.products.find(p=>p.id==id)
  }


  addProduct(product:Product):void
  {
     this.products.push(product)
  }

  updateProduct(id:number,updateProduct:Product)
  {

  }


  deleteProduct(id:number) :void
  {
    this.products = this.products.filter(p=>p.id!==id)
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

    getProductCount(): Observable<any> {

    const totalProducts = this.products.length;

    const availableProducts =
      this.products.filter(p => p.isAvailable).length;

    return of({
      totalProducts,
      availableProducts
    });
  }


}
