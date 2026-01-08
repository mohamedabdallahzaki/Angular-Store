import { Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  loadingCount:number = 0
  constructor(private spinner:NgxSpinnerService) { }

  loading(){
    this.loadingCount++;
    this.spinner.show();
  }

  idle(){
    this.loadingCount--;
    if(this.loadingCount<=0){{
      this.loadingCount = 0;
      this.spinner.hide();
    }
    }
}
}