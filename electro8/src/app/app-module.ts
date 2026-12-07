import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductsComponent } from './components/products/products';
import { ProductDetailsComponent } from './components/product-details/product-details';
import { OffersComponent } from './components/offers/offers';
import { CartComponent } from './components/cart/cart';
import { CheckoutComponent } from './components/checkout/checkout';
import { ConfirmationComponent } from './components/confirmation/confirmation';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, ProductsComponent, ProductDetailsComponent, OffersComponent, CartComponent, CheckoutComponent, ConfirmationComponent],
  imports: [BrowserModule, AppRoutingModule,FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
