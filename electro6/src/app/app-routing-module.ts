import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { ProductsComponent } from './components/product/product';
import { ProductDetailsComponent } from './components/product-details-component/product-details-component';
import { AddProductComponent } from './components/add-product-component/add-product-component';

const routes: Routes = [

  { path: '', component: HomeComponent },

  { path: 'products', component: ProductsComponent },

  { path: 'product-details/:id', component: ProductDetailsComponent },

  { path: 'add-product', component: AddProductComponent }

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
