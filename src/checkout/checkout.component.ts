import { Component, OnInit } from '@angular/core';
import { BasketService } from '../basket/basket.service';
import { AccountService } from '../account/account.service';
import { IBasket, IBasketItem } from '../shared/models/basket';
import { OrderSummaryComponent } from "../Components/order-summary/order-summary.component";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  imports: [OrderSummaryComponent,CommonModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit {
   isUserAuthenticated:boolean=false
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

  removeBasketItem(item: IBasketItem){
    this.basketService.removeItemFromBasket(item);
  }

  incrementItem(item: IBasketItem){
    this.basketService.incrementItem(item);
  }

  decrementItem(item: IBasketItem){
    this.basketService.decrementItem(item);
  }

  orderNow(item: IBasket){
    this.basketService.basketCheckout(item);
  }



}
