import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
<div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 class="text-2xl font-bold">Titre : {{ title() }}</h1>

    <input #InputAge type="number" placeholder="Entrez votre âge" (input)="onAgeEdit(InputAge.valueAsNumber)" />

    <p>Age : {{ AgeAsked }}</p>

    <p>Votre âge dans 10 ans sera : {{ AgeAsked + 10 }}</p>

    <div>
      <input #InputPassWord [type]="inputPassWord" placeholder="Entrez votre mot de passe" (input)="onPassWordEdit(InputPassWord.value)" />
      <br>
      <button (click)="PassWordVisible()"> Afficher le mot de passe </button>
    </div>
    valeur : {{ counter }}


    <div class="flex gap-2">
        <button class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white" (click)="ajouter()">incr</button>
        <button class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white" (click)="enlever()">decr</button>
        <button class="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded text-white" (click)="reset()">reset</button>
    </div>
    <div>
      <p class="{{ TextColor }}" >Message coloré</p>
    </div>

    <div>
      <button (click)="TextColorChange('text-red-500')" class="text-black hover:text-red-600 px-4 py-2 rounded border border-gray-300">Error</button>
      <button (click)="TextColorChange('text-green-500')" class="text-black hover:text-green-600 px-4 py-2 rounded  border border-gray-300">Success</button>
    </div>
</div>
   `,
})
export class App {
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
  /*
  PassWordVisible(){
    if(this.PassWord_Text=='password'){
      this.PassWord_Text='text';
    }else if (this.PassWord_Text=='text'){
      this.PassWord_Text='password';
    }
  }
  */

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
