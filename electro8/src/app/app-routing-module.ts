import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductsComponent } from './components/products/products'; 
import { ProductDetailsComponent } from './components/product-details/product-details';
import { OffersComponent } from './components/offers/offers'; 
import { CartComponent } from './components/cart/cart'; 
import { CheckoutComponent } from './components/checkout/checkout'; 
import { ConfirmationComponent } from './components/confirmation/confirmation'; 

const routes: Routes = [

  { path: '', redirectTo: 'products', pathMatch: 'full' },

  { path: 'products', component: ProductsComponent },

  { path: 'product/:id', component: ProductDetailsComponent },

  { path: 'offers', component: OffersComponent },

  { path: 'cart', component: CartComponent },

  { path: 'checkout', component: CheckoutComponent },

  { path: 'confirmation', component: ConfirmationComponent },

  { path: '**', redirectTo: 'products' }

];

@NgModule({

  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]

})
export class AppRoutingModule { }