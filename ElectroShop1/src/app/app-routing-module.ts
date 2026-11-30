import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Categories } from './components/categories/categories';
import { NotFound } from './components/not-found/not-found';
import { ProductDetails } from './components/product-details/product-details';
import { Products } from './components/products/products';


const routes: Routes = [

  { path: '', component: Home },
  { path: 'home', component: Home},
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'products/:id', component: ProductDetails },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
