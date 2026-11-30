import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('test');

  isOpen: boolean = true;

  products = [
    {
      id: 1,
      name: "Laptop",
      price: 500,
      status: "Available"
    },
    {
      id: 2,
      name: "Phone",
      price: 300,
      status: "OutOfStock"
    },
    {
      id: 3,
      name: "Mouse",
      price: 20,
      status: "Available"
    }
  ];


}
