import { Component, OnInit } from '@angular/core';

interface User {
  uName: string;
  password: string;
}

@Component({
  selector: 'app-form-validation',
  templateUrl: './form-validation.component.html',
  styleUrls: ['./form-validation.component.css']
})
export class FormValidationComponent {
  
  login: User;
  constructor() {
    this.login = {
      uName: '',
      password: ''
    };
  }


}
