import { Component } from '@angular/core';
import { categories } from '../../models/categories-data';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

  categories: any[] = [];

  loading: boolean = true;

  ngOnInit(): void {

    setTimeout(() => {

      this.categories = categories;

      this.loading = false;

    }, 1000);

  }

}
