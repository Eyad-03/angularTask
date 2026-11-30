import { Product } from './product';

export const products: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 800,
    category: 'Computers',
    image: 'https://placehold.co/300x200?text=Laptop',
    available: true,
    discount: 10
  },
  {
    id: 2,
    name: 'iPhone',
    price: 1000,
    category: 'Phones',
    image: 'https://placehold.co/300x200?text=iPhone',
    available: true,
    discount: 15
  },
  {
    id: 3,
    name: 'Headphones',
    price: 100,
    category: 'Accessories',
    image: 'https://placehold.co/300x200?text=Headphones',
    available: false,
    discount: 0
  },
  {
    id: 4,
    name: 'Samsung TV',
    price: 600,
    category: 'Electronics',
    image: 'https://placehold.co/300x200?text=TV',
    available: true,
    discount: 20
  }
];