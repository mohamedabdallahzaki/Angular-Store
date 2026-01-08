import { Component, OnInit } from '@angular/core';
import { StoreService } from '../store.service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../shared/models/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {  BreadcrumbService } from 'xng-breadcrumb';
import { BasketService } from '../../basket/basket.service';

@Component({
  selector: 'app-product-details',
  imports: [FormsModule,CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent implements OnInit {
  product?:IProduct;;
  quantity=0;
  constructor(
    private storeService:StoreService,
    private activatedRoute:ActivatedRoute,
    private bcService:BreadcrumbService,
    private basketService:BasketService
  ) { }
  ngOnInit(): void {
    this.loadProduct()
  }




  dec() { if (this.quantity > 1) this.quantity--; }
  inc() { this.quantity++; }

  addToCart() {
    if(this.product)
    this.basketService.addItemToBasket(this.product, this.quantity)
  }
  loadProduct(){
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    this.storeService.getProductById(id!).subscribe({
      next: (res) => {
        this.product = res;
        this.bcService.set('@productDetails',res.name);
        console.log(this.product);
      }
      ,
      error:(err)=>{
        console.log(err)
      }
    })

  }


}
