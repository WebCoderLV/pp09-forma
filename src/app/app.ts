import { Component, signal } from '@angular/core';
import { Field, form } from '@angular/forms/signals';
import { UserForma } from './userModel';

@Component({
  selector: 'app-root',
  imports: [Field],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  userSignal = signal<UserForma>({
    datums: 'uoiu io uoi u oi',
    users: [{ name: '', age: 0, email: '' }]
  });

  userForma = form(this.userSignal);

  onPoga(){
    for(const useritis of this.userForma.users().value()) {
      console.log(useritis.name, useritis.age, useritis.email);
    }
    
  }
}
