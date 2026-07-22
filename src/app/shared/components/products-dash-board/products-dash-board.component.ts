import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-products-dash-board',
  templateUrl: './products-dash-board.component.html',
  styleUrls: ['./products-dash-board.component.scss']
})
export class ProductsDashBoardComponent implements OnInit {
  ProductArr: Array<IProduct> = []
  constructor(private productservice: ProductService,
    private routes: ActivatedRoute
  ) {
    this.ProductArr = this.routes.snapshot.data['products']
  }

  ngOnInit(): void {
    // this.productservice.fetchproducts()
    //   .subscribe({
    //     next: res => {
    //       this.ProductArr = res
    //     },
    //     error: err => {
    //       console.log(err);

    //     }
    //   })
  }

  trackByFun(index: number, product: IProduct) {
    return product.pid
  }

}
