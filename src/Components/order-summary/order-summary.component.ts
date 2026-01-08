import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BasketService } from '../../basket/basket.service';
import { Basket } from '../../shared/models/basket';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-order-summary',
  imports: [CommonModule, RouterLink],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.scss'
})
export class OrderSummaryComponent {
  constructor(public basketService:BasketService) {
    
  }

 
}
