import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('store');

  products = [
    {image:"https://media.action.jo/cdn-cgi/image/w=2000,h=2000,f=webp,q=100,fit=contain/https://media.action.jo/32732/vDs5mcc2d4d67tCTnu3hPYmvl6rPfHnNZ9aHitf6.webp",title:"MacBook Pro",price:"20$",status:"stock"},
    {image:"https://media.action.jo/cdn-cgi/image/w=2000,h=2000,f=webp,q=100,fit=contain/https://media.action.jo/32732/vDs5mcc2d4d67tCTnu3hPYmvl6rPfHnNZ9aHitf6.webp",title:"ipad Air",price:"18$",status:"stock"},
    {image:"https://media.action.jo/cdn-cgi/image/w=2000,h=2000,f=webp,q=100,fit=contain/https://media.action.jo/32732/vDs5mcc2d4d67tCTnu3hPYmvl6rPfHnNZ9aHitf6.webp",title:"iphone 14",price:"18$",status:"out stock"}
  
  ]


}
