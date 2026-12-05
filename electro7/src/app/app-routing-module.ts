
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home-component/home-component';
import { ProductsComponent } from './components/products-component/products-component';
import { CategoriesComponent } from './components/categories-component/categories-component';
import { ProductDetails } from './components/product-details/product-details';
import { SpecialOffers } from './components/special-offers/special-offers';
import { NotFound } from './components/not-found/not-found';

const routes: Routes = [

  { path: '', component: HomeComponent },

  { path: 'products', component: ProductsComponent },

  { path: 'products/:id', component: ProductDetails },

  { path: 'categories', component: CategoriesComponent },

  { path: 'special-offers', component: SpecialOffers },

  { path: '**', component: NotFound }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
