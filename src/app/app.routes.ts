import { Routes, provideRouter } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { NotFoundComponent } from '../Components/Pages/not-found/not-found.component';
import { UnauthorizedComponent } from '../Components/Pages/unauthorized/unauthorized.component';
import { ServerErrorComponent } from '../Components/Pages/server-error/server-error.component';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StoreComponent } from '../store/store.component';
import { ProductDetailsComponent } from '../store/product-details/product-details.component';
import { BreadcrumbComponent } from 'xng-breadcrumb';
import { skip } from 'rxjs';
import { SigninRedirectCallbackComponent } from '../account/signin-callback/signin-callback-redirect.component';
import { SignoutRedirectCallbackComponent } from '../account/signout-callback/signout-callback-redirect.component';
import { AuthGuard } from '../Components/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, data: { breadcrumb: 'Home' } },
  { path: 'store', children: [
      { path: '', component: StoreComponent, data: { breadcrumb: 'Store' } },
      { path: ':id', component: ProductDetailsComponent, data:{ breadcrumb:{ alias:'productDetails'} } }
    ]
  },
  {path:'basket', loadComponent : () => import ('../basket/basket.component').then(mod => mod.BasketComponent)
    , data: {breadcrumb:'Basket'}
  },
  {path:'Login',loadComponent:() => import ('../account/login/login.component').then(l => l.LoginComponent) , data:{breadcrumb:{skip :true}}},
  {path:'Register',loadComponent:() => import ('../account/register/register.component').then(r => r.RegisterComponent), data:{breadcrumb:{skip :true} }},
  {path:'checkout', canActivate:[AuthGuard] ,loadComponent: () => import ('../checkout/checkout.component').then(c => c.CheckoutComponent),
    
    data:{breadcrumb:'Checkout'}
   },
   {path:'signin-callback',component:SigninRedirectCallbackComponent},
   {path:'signout-callback',component:SignoutRedirectCallbackComponent},
  { path: 'not-found', component: NotFoundComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: 'server-error', component: ServerErrorComponent }, 
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});