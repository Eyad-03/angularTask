import { Service } from '@angular/core';
import { Product } from '../models/product.model';

@Service()
export class ProductService {

products:Product[] =
[

    {
      id: 1,
      name: 'Dell Laptop',
      description: 'Powerful laptop for programming and work.',
      price: 1000,
      category: 'Laptops',
      image: 'https://placehold.co/300x200?text=Dell+Laptop',
      isAvailable: true,
      discount: 0.20
    },
    {
      id: 2,
      name: 'HP Laptop',
      description: 'High performance laptop for daily use.',
      price: 850,
      category: 'Laptops',
      image: 'https://placehold.co/300x200?text=HP+Laptop',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 3,
      name: 'iPhone 16',
      description: 'Apple smartphone with advanced camera.',
      price: 900,
      category: 'Smartphones',
      image: 'https://placehold.co/300x200?text=iPhone',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 4,
      name: 'Samsung S25',
      description: 'Samsung smartphone with modern features.',
      price: 800,
      category: 'Smartphones',
      image: 'https://placehold.co/300x200?text=Samsung',
      isAvailable: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Wireless Mouse',
      description: 'Comfortable wireless mouse.',
      price: 25,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Mouse',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 6,
      name: 'Keyboard',
      description: 'Mechanical keyboard for daily work.',
      price: 50,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Keyboard',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Gaming PC',
      description: 'Powerful computer for gaming.',
      price: 1500,
      category: 'Gaming',
      image: 'https://placehold.co/300x200?text=Gaming+PC',
      isAvailable: true,
      discount: 0.25
    },
    {
      id: 8,
      name: 'PlayStation 5',
      description: 'Enjoy your favorite video games.',
      price: 600,
      category: 'Gaming',
      image: 'https://placehold.co/300x200?text=PS5',
      isAvailable: true,
      discount: 0.10
    },
    {
      id: 9,
      name: 'Gaming Headset',
      description: 'High quality headset for gaming.',
      price: 100,
      category: 'Gaming',
      image: 'https://placehold.co/300x200?text=Headset',
      isAvailable: false,
      discount: 0.05
    },
    {
      id: 10,
      name: 'Air Fryer',
      description: 'Modern air fryer for your kitchen.',
      price: 120,
      category: 'Home Appliances',
      image: 'https://placehold.co/300x200?text=Air+Fryer',
      isAvailable: true,
      discount: 0.15
    },
    {
      id: 11,
      name: 'Vacuum Cleaner',
      description: 'Powerful vacuum cleaner.',
      price: 200,
      category: 'Home Appliances',
      image: 'https://placehold.co/300x200?text=Vacuum',
      isAvailable: true,
      discount: 0
    },
    {
      id: 12,
      name: 'Smart Watch',
      description: 'Smart watch with fitness tracking.',
      price: 180,
      category: 'Accessories',
      image: 'https://placehold.co/300x200?text=Watch',
      isAvailable: true,
      discount: 0.20
    }

]

getProducts():Product[]
{
    return this.products;
}

getProductById(id:number):Product | undefined
{
    return this.products.find(p=>p.id==id)
}

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }


}
