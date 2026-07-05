import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { UsersComponent } from './shared/components/users/users.component';
import { ProductsDashBoardComponent } from './shared/components/products-dash-board/products-dash-board.component';
import { FairsComponent } from './shared/components/fairs/fairs.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { ProductsComponent } from './shared/components/products/products.component';
import { UserDashBoardComponent } from './shared/components/user-dash-board/user-dash-board.component';
import { UserFormComponent } from './shared/components/user-form/user-form.component';
import { HomepageComponent } from './shared/components/homepage/homepage.component';
import { FairsDashBoardComponent } from './shared/components/fairs-dash-board/fairs-dash-board.component';
import { FairsDetailsComponent } from './shared/components/fairs-details/fairs-details.component';
import { AuthComponent } from './shared/components/auth/auth.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'home',
    component: HomepageComponent
  },
  {
    path: 'users',
    component: UserDashBoardComponent,
    children: [
      {
        path: 'adduser',
        component: UserFormComponent
      },
      {
        path: ':userId',
        component: UsersComponent
      },
      {
        path: ':userId/edit',
        component: UserFormComponent
      },
    ]
  },


  {
    path: 'products',
    component: ProductsDashBoardComponent,
    children: [
      {
        path: 'addproduct',
        component: ProductFormComponent
      },
      {
        path: ':productId',
        component: ProductsComponent
      },
      {
        path: ':productId/edit',
        component: ProductFormComponent
      },
    ]
  },

  {
    path: 'fairs',
    component: FairsDashBoardComponent,
    children: [
      {
        path: ':fairsId',
        component: FairsDetailsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
