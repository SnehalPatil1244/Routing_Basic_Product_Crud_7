import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IProduct } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  ProductForm !: FormGroup
  isinEditMode: boolean = false
  productId !: string
  productObj !: IProduct
  DisableUpdatebtn: boolean = false

  constructor(private productservice: ProductService,
    private router: Router,
    private Routes: ActivatedRoute,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.createproductform()
    this.patchproductdata()

  }

  createproductform() {
    this.ProductForm = new FormGroup({
      pname: new FormControl(null, [Validators.required]),
      pprice: new FormControl(null, [Validators.required]),
      pstatus: new FormControl('In-Progress'),
      pdescription: new FormControl(null, [Validators.required]),
      pimage: new FormControl(null, [Validators.required]),
      canReturn: new FormControl(1)
    })
  }

  onproductsubmit() {
    if (this.ProductForm.invalid) {
      this.ProductForm.markAllAsTouched()
    } else {
      let product: IProduct = {
        ...this.ProductForm.value, pid: Date.now().toString()
      }
      this.productservice.createproduct(product)
        .subscribe({
          next: res => {
            this.ProductForm.reset()
            this.snackbar.opensnackbar(res.msg)

            this.router.navigate(['products', product.pid], {
              queryParams: { cr: res.data.canReturn }
            }

            )
          },
          error: err => {
            console.log(err);

          }
        })
    }
  }

  patchproductdata() {
    this.productId = this.Routes.snapshot.paramMap.get('productId')!
    if (this.productId) {
      this.isinEditMode = true
      this.productservice.fetchProductById(this.productId)
        .subscribe({
          next: res => {
            this.ProductForm.patchValue(res)
          }
        })
    }
  }

  onUpdate() {
    if (this.ProductForm.invalid) {
      this.ProductForm.markAllAsTouched()
    } else {
      let updatedproduct: IProduct = {
        ...this.ProductForm.value, pid: this.productId
      }
      this.productservice.onupdateproduct(updatedproduct)
        .subscribe({
          next: res => {
            this.ProductForm.reset()
            this.isinEditMode = false
            this.snackbar.opensnackbar(res.msg)
            this.router.navigate(['products', updatedproduct.pid], {
              queryParams: { cr: updatedproduct.canReturn }
            })
          },
          error: err => {
            console.log(err);
          }
        })
    }
  }
  canDeactivate(): boolean {
    if (this.ProductForm.dirty && this.isinEditMode) {
      return confirm(`Are You Sure You Want To Discard The Changes !!`)
    }
    return true
  }
}
