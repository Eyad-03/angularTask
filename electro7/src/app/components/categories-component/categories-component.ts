import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-categories-component',
  standalone: false,
  styleUrl: './categories-component.css',
  templateUrl: './categories-component.html',
})
export class CategoriesComponent {

productService = inject(ProductService)

categories:string[] =[]
products:Product[] =[]
selectedCategory :string= ""

ngOnInit()
{
 this.categories = this.productService.getCategories()
 this.products = this.productService.getProducts()
}


selectCategory(category:string):void
{
this.selectedCategory=category
}

getCategoryCount(category:string):number
{
return this.products.filter(p=>p.category==category).length
}


get filteredProducts():Product[]
{
  return this.products.filter(p=>p.category==this.selectedCategory)
}



}
