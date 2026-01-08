import { Component, Directive, OnInit } from '@angular/core';
import {  RouterLink, RouterLinkActive } from '@angular/router';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BasketService } from '../../basket/basket.service';
import { FormsModule } from '@angular/forms';
import { IBasketItem } from '../../shared/models/basket';
import { CommonModule } from '@angular/common';
import { AccountService } from '../../account/account.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CollapseModule, BsDropdownModule,RouterLink , RouterLinkActive,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit { 

isUserAuthenticated:boolean=false
isCollapsed:boolean= true;


constructor(public basketService:BasketService , private accountService:AccountService){}
  ngOnInit(): void {
     this.accountService.currentUser$.subscribe({
      next:(res)=>{
        this.isUserAuthenticated = res;
        console.log('is auth',this.isUserAuthenticated)
      },
      error:err =>{
        console.log('An error occurred')
      }
    })
  }

  login(){
    this.accountService.login();
  }

  logout(){
    this.accountService.logout();
  }

getBasketCount(items:IBasketItem[]):number{
  return items.reduce((sum,item) => sum + item.quantity,0)
}
}
