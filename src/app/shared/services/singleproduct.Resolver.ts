import { ActivatedRouteSnapshot, CanActivate, Resolve, RouterStateSnapshot } from "@angular/router";
import { IProduct } from "../models/product";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthService } from "./auth.service";
import { ProductService } from "./product.service";

@Injectable({
    providedIn : "root"
})
export class singleproductResolver implements Resolve<IProduct | IProduct[]>{
   private productservice = inject(ProductService)
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): IProduct | IProduct[] | Observable<IProduct | IProduct[]> | Promise<IProduct | IProduct[]> {
       let productId = route.paramMap.get('productId')
       if(productId){
        return this.productservice.fetchProductById(productId)
       }else {
         return this.productservice.fetchproducts()
       }
    }

}