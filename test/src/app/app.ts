import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('test');

  name = "samsung galaxy";
  price = 1250.567;
  discount = 0.15;

  numbers = [10, 20, 30, 40, 50];


}
