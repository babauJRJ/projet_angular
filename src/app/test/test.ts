import { Component } from '@angular/core';
import { signal } from '@angular/core';


@Component({
  selector: 'app-test',
  imports: [],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test {
  protected readonly title = signal('projet_angular');
  age = 30+30;
  counter = 0;
  AgeAsked=0;
  TextColor=``;
  PassWord='';

  onPassWordEdit(NewPassWord : string) {
    this.PassWord = NewPassWord;
    console.log('Mot de passe :', this.PassWord);
  }
  
  inputPassWord: 'password' | 'text' = 'password';
  PassWordVisible() {
    this.inputPassWord = this.inputPassWord === 'password' ? 'text' : 'password';
  }

  onAgeEdit(NewAge : number) {
    this.AgeAsked = NewAge;
    console.log('Age demandé :', this.AgeAsked);
  }
  ajouter() {
    this.counter += 2000;
  }

  enlever(){
    this.counter -= 2000;
  }

  reset() {
    this.counter = 0;
  }
  TextColorChange(NewColor : string){
    this.TextColor = NewColor;
  }

}
