import { Component } from '@angular/core';
import { BasketService } from './basket.service';
import { IBasket, IBasketItem } from '../shared/models/basket';
import { CommonModule } from '@angular/common';
import { OrderSummaryComponent } from '../Components/order-summary/order-summary.component';

@Component({
  selector: 'app-basket',
  imports: [CommonModule,OrderSummaryComponent],
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.scss',
})
export class BasketComponent {
  constructor(public basketService: BasketService) {}

  decrease(item: IBasketItem) {
    this.basketService.decrementItem(item);
  }

  increase(item: IBasketItem) {
    this.basketService.incrementItem(item);
  }

  remove(item: IBasketItem) {
    this.basketService.removeItemFromBasket(item);
  }
}
