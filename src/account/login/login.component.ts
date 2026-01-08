import { Component } from '@angular/core';
import { AccountService } from '../account.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  title:string= 'Login'

  constructor(private accountService:AccountService,private router:Router){}

  login(){
    this.accountService.login();
  }

}
