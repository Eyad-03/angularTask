import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './components/home-component/home-component';
import { ProductsComponent } from './components/products-component/products-component';
import { CategoriesComponent } from './components/categories-component/categories-component';
import { ProductDetails } from './components/product-details/product-details';
import { SpecialOffers } from './components/special-offers/special-offers';
import { NotFound } from './components/not-found/not-found';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    ProductsComponent,
    CategoriesComponent,
    ProductDetails,
    SpecialOffers,
    NotFound,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
