import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IBrand, IProduct, IType } from '../shared/models/product';
import { StoreService } from './store.service';
import { ProductItemComponent } from './product-item/product-item.component';
import { CommonModule } from '@angular/common';
import { StoreParams } from '../shared/models/storeParams';
import { PaginationComponent } from "ngx-bootstrap/pagination";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-store',
  imports: [ProductItemComponent, PaginationComponent,FormsModule],
  templateUrl: './store.component.html',
  exportAs: 'ngModel',
  styleUrl: './store.component.scss'
})
export class StoreComponent implements OnInit {
  @ViewChild('search') searchTerm?: ElementRef ;
   products:IProduct[] = [];
   types:IType[] = [];
   brands:IBrand[]=[];
   storeParams = new StoreParams();
   sortOptions = [
    {name:'Alphabetical', value:'name'},
    {name:'Price: Low to High', value:'priceAsc'},
    {name:'Price: High to Low', value:'priceDesc'},
   ];
   currentPage:number = 4;
   smallPages:number = 1;
   totalCount:number = 0;
   itemPerPageOptions = [
    {name:"Default", value:10},
    {name:'5/page', value:5},
    {name:'15/page', value:15},
    {name:'20/page', value:20},
   ]
   constructor (private storeService:StoreService){}
  ngOnInit(): void {
    this.getAllProducts();
    this.getAllBrands();
    this.getAllTypes();
}

getAllProducts(){
  this.storeService.getAllProducts(this.storeParams).subscribe({
      next: (res) => {
        this.products = res.data;
        this.storeParams.pageSize = res.pageSize;
        this.storeParams.pageNumber = res.pageIndex;
        this.totalCount = res.count;
        console.log(this.products);
      },
      error: (err) => {
        console.error(err);
      }
    })
}

getAllTypes(){
 this.storeService.getAllTypes().subscribe({
     next: (data) => {
      this.types= [{id:'',name:'All'},...data]
      console.log(this.types);
     }
   });
}

getAllBrands(){{
 this.storeService.getAllBrands().subscribe({
      next: (data) => {
        this.brands= [{id:'',name:'All'},...data];
        console.log(this.brands);
      }
    });
}


}

onBrandSelected(bransId:string){
  this.storeParams.brandId = bransId;
  this.getAllProducts()
}

onTypesSelected(typeId:string){
  this.storeParams.typeId = typeId;
  this.getAllProducts()
}

onSortSelected(sort:any){
  this.storeParams.sort = sort.value;
  this.getAllProducts()
}

onPageChange(event:any){
  this.storeParams.pageNumber = event.page;
  this.getAllProducts(); 
}

onSearch(){
  this.storeParams.search = this.searchTerm?.nativeElement.value;
  this.storeParams.pageNumber =1;
  this.getAllProducts();

}

onReset(){
  this.searchTerm!.nativeElement.value = '';
  this.storeParams = new StoreParams();
  this.getAllProducts();
}

onItemPerPageChange (event:any){
  this.storeParams.pageSize = event.value;
  this.getAllProducts();
}

}