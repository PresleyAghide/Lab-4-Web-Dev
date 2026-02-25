import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListComponent } from './list-component/list-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  hide:boolean = false;
  count: number = 0;
  OnImageDoubleClick() {
    if(this.hide === true) {
      this.hide=false;
    } else {
      this.hide = true;
  }
}
   onButtonClick() {
    this.count++;
  }
}
