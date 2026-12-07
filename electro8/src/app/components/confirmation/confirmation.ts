import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.html',
  styleUrls: ['./confirmation.css'],
  standalone: false
})
export class ConfirmationComponent implements OnInit {

  order: any;

  constructor(private location: Location) {}

  ngOnInit(): void {

    const state = this.location.getState() as any;

    this.order = state.order;

  }

}