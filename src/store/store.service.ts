import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IResponseDto } from '../shared/models/Response';
import { IBrand, IProduct, IType } from '../shared/models/product';
import { Observable } from 'rxjs';
import { StoreParams } from '../shared/models/storeParams';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
   baseUrl = "http://localhost:8010/";
   
  constructor(private http:HttpClient) { }

  getAllProducts(storeParams:StoreParams):Observable<IResponseDto<IProduct>>{
    let params= new HttpParams();
    if(storeParams.brandId){
      params = params.append('brandId', storeParams.brandId)
    }
    if(storeParams.typeId){
      params = params.append('typeId', storeParams.typeId)
    }

    if(storeParams.sort){
      params = params.append('sort', storeParams.sort)
    }
    if(storeParams.search){
      params = params.append('search', storeParams.search)
    }

    params = params.append('PageIndex', storeParams.pageNumber);
    params = params.append('PageSize', storeParams.pageSize);

    return this.http.get<IResponseDto<IProduct>>(`${this.baseUrl}Catalog/GetAllProducts`, {params});
  }

  getAllBrands(){
    return this.http.get<IBrand[]>(`${this.baseUrl}Catalog/GetAllBrands`);
  }    

  getAllTypes(){
    return this.http.get<IType[]>(`${this.baseUrl}Catalog/GetAllTypes`);
  }

  getProductById(id:string){
       
       return this.http.get<IProduct>(`${this.baseUrl}Catalog/GetProductById/${id}`);
  }
}
 