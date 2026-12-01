import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductsComponent } from './components/product/product';
import { ProductDetailsComponent } from './components/product-details-component/product-details-component';
import { HomeComponent } from './components/home-component/home-component';
import { AddProductComponent } from './components/add-product-component/add-product-component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, ProductsComponent, ProductDetailsComponent, HomeComponent, AddProductComponent],
  imports: [BrowserModule, AppRoutingModule,FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
