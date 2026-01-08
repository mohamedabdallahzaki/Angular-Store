import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AccountService } from "../account.service";

@Component({
  selector: 'app-signin-redirect-callback',
  template: `<div></div>`
})
export class SigninRedirectCallbackComponent implements OnInit {
  returnUrl!: string;
  constructor(private _router: Router, private acntService: AccountService) { }

ngOnInit(): void {
  this.acntService.finishLogin()
    .then(user => {
      console.log('inside finish login');

      const returnUrl = localStorage.getItem('returnUrl') || '/';
      this._router.navigateByUrl(returnUrl);  
      localStorage.removeItem('returnUrl');
    });
}

}