import { Component, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../Components/navbar/navbar.component";
import { NgxSpinnerModule } from 'ngx-spinner';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, RouterModule, HeaderComponent,NgxSpinnerModule],  
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{

  constructor(private basketService:BasketService){}
  ngOnInit(): void {
    const basketName =  localStorage.getItem('basket_userName');
    if(basketName){
     this.basketService.getBasket(basketName);
    }
    
    }



}
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { HeaderComponent } from "../Components/header/header.component";
import { BasketService } from '../basket/basket.service';





export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideHttpClient()
  ]
};
