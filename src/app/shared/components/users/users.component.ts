import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  userDetails !: Iuser
  userId !: string

  constructor(private routes: ActivatedRoute,
    private userservice: UsersService,
    private matdialog: MatDialog,
    private snackbar: SnackbarService,
    private router : Router
  ) { }

  ngOnInit(): void {
    this.routes.params.subscribe(params => {
      this.userId = params['userId']
      if (this.userId) {
        this.userservice.fetchproductById(this.userId)
          .subscribe({
            next: data => {
              this.userDetails = data
            },
            error: err => {
              console.log(err);
            }
          })
      }
    })
  }

  onRemove() {
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This Id ${this.userId}`
    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed().subscribe(res => {
      if(res){
        this.userservice.onremoveuser(this.userDetails.userId)
        .subscribe(res => {
          this.snackbar.opensnackbar(res.msg)
          this.userservice.fetchusers()
          .subscribe(res => {
            this.router.navigate(['/users',res[0].userId])
          })
        })
      }
    })

  }
}
