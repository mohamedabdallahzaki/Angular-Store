import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Basket, IBasket, IBasketItem, IBasketTotal } from '../shared/models/basket';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { IProduct } from '../shared/models/product';
import { AccountService } from '../account/account.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  baseUrl = 'http://localhost:8010/';
  private basketSource = new BehaviorSubject<Basket | null>(null);
  basketSource$ = this.basketSource.asObservable();

  private basketTotal = new BehaviorSubject<IBasketTotal| null>(null);
  basketTotal$ = this.basketTotal.asObservable();



  constructor(private httpClient: HttpClient,private accountService:AccountService, private router:Router) {}

  getBasket(userName: string) {
  return  this.httpClient
      .get<IBasket>(this.baseUrl + 'Basket/GetBasket/' + userName)
      .subscribe({
        next: (basket) => {
          this.basketSource.next(basket);
          this.calcultateTotal();
        }, 
      });
  }
    
  setBasket(basket:IBasket){
   return this.httpClient.post<IBasket>(this.baseUrl + 'Basket/CreateBasket', basket).subscribe({
      next: basket =>{
        this.basketSource.next(basket);
        this.calcultateTotal();
      }
    })
  }
  
deleteBasket(userName: string) {
  return this.httpClient.delete(this.baseUrl +"Basket/DeleteBasket"+userName).subscribe({
    next: res =>{
       this.basketSource.next(null);
       this.basketTotal.next(null);
    },
    error: err => {
      console.log(err)
    }
  })
}

  getCurrentBasket(){
    return this.basketSource.value
  }

  addItemToBasket(item:IProduct, quantity:number=1){
    const itemToAdd :IBasketItem = this.mapProductItemToBasketItem(item);
    const basket = this.getCurrentBasket() ?? this.createBasket();

     basket.items = this.addOrUpdateItem(basket.items, itemToAdd, quantity); 

     this.setBasket(basket);

  }
  mapProductItemToBasketItem(item:IProduct):IBasketItem{
    return {
      productId : item.id,
      productName : item.name,
      price:item.price ,
      quantity:1,
      imageFile:item.imageFile
       }
  }
  createBasket(){
    const basket = new Basket();
    localStorage.setItem('basket_userName', 'mohamed');
    return basket;
  }
  
  addOrUpdateItem(items: IBasketItem[], itemToAdd: IBasketItem, quantity: number): IBasketItem[] {
   const item:any = items.find(x => x.productId ===itemToAdd.productId );
   if(item){
      item.quantity += quantity;
      
   }
   else{
    itemToAdd.quantity = quantity;
    items.push(itemToAdd);
   }
   return items;
  }

  incrementItem(item:IBasketItem){
    const basket = this.getCurrentBasket();
    if(!basket) return;

    const itemFoundIndex:number = basket.items.findIndex((x) => x.productId === item.productId);

    basket.items[itemFoundIndex].quantity++;

    this.setBasket(basket);

  }
   decrementItem(item:IBasketItem){
    const basket = this.getCurrentBasket();
    if(!basket) return;

    const itemFoundIndex:number = basket.items.findIndex((x) => x.productId === item.productId);
    if(basket.items[itemFoundIndex].quantity > 0){
      basket.items[itemFoundIndex].quantity--;
      this.setBasket(basket);
    }
    else{
      this.removeItemFromBasket(basket.items[itemFoundIndex]);
    }
  

  }

  removeItemFromBasket(item:IBasketItem){
    const basket:Basket|null = this.getCurrentBasket();
    if(!basket) return;

    const itemFoundIndex:number = basket.items.findIndex((x) => x.productId === item.productId);
    if(basket.items.some((x) => x.productId === item.productId))
    {
    basket.items =basket.items.filter((x) => x.productId !== item.productId);
    if(basket.items.length > 0){

      this.setBasket(basket);
    }
    else{
      localStorage.removeItem('basket_userName');
      this.deleteBasket(basket.userName);
    }
    }

  }
  basketCheckout(basket:IBasket){
    const httpOptions = {
      headers: new HttpHeaders({
        'headers':'application/json',
        'Authorization':this.accountService.authorizationHeaderValue
      })
    }

    this.httpClient.post<IBasket>(this.baseUrl+'Basket/CheckoutV2',basket , httpOptions ).subscribe({
      next:basket =>{
        this.basketSource.next(null),
        this.router.navigateByUrl('/')
      },
      error: err => {
        console.log('checkout error ' , err)
      }
    })
  }
  private calcultateTotal(){
    const basket = this.getCurrentBasket();
    if(!basket) return;

    const total = basket.items.reduce((x,y)=> (y.quantity * y.price) +x , 0 );

   return this.basketTotal.next({total});
   }
}
