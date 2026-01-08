import { Component, Input } from '@angular/core';
import { IProduct } from '../../shared/models/product';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BasketService } from '../../basket/basket.service';

@Component({
  selector: 'app-product-item',  
  imports: [CommonModule,RouterLink],
  standalone: true,
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {

  @Input() product?: IProduct ;

  constructor(private basketService:BasketService){}

  addToCart(){
    if(this.product){
      this.basketService.addItemToBasket(this.product);
    }
  }

}
