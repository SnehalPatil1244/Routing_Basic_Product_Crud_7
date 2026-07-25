import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../models/user';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { SnackbarService } from '../../services/snackbar.service';
import { FocusMonitor } from '@angular/cdk/a11y';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  Userform !: FormGroup
  isinEditMode: boolean = false
  edituser?: Iuser
  userId !: string

  constructor(private userserive: UsersService,
    private snackbar: SnackbarService,
    private router: Router,
    private Routes: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createUserForm()
    this.isPermenantAddHandler()
    this.isAddSameHandler()
    this.patchvalueinform()
  }

  isPermenantAddHandler() {
    this.formcontrols['address'].get('current')?.valueChanges
      .subscribe(val => {
        if (this.formcontrols['address'].get('current')?.valid) {
          this.formcontrols['isAddSame'].enable()
        } else {
          this.formcontrols['isAddSame'].reset()
          this.formcontrols['isAddSame'].disable()
        }
      })
  }

  isAddSameHandler() {
    this.formcontrols['isAddSame'].valueChanges
      .subscribe(val => {
        if (val) {
          let currentAdd = this.formcontrols['address'].get('current')?.value
          this.formcontrols['address'].get('permanent')?.patchValue(currentAdd)
          this.formcontrols['address'].get('permanent')?.disable()
        }
        else if (this.isinEditMode && !val) {
          this.formcontrols['address'].get('permanent')?.patchValue(this.edituser?.address.permanent)
          this.formcontrols['address'].get('permanent')?.enable()
        }
        else {
          this.formcontrols['address'].get('permanent')?.reset()
          this.formcontrols['address'].get('permanent')?.enable()
        }
      })
  }

  createUserForm() {
    this.Userform = new FormGroup({
      userName: new FormControl(null, [Validators.required]),
      userRole: new FormControl('Candidate'),
      profileDescription: new FormControl(null, Validators.required),
      profileImage: new FormControl(null, [Validators.required]),
      experienceYears: new FormControl(null, [Validators.required]),
      isActive: new FormControl(null, [Validators.required]),
      isAddSame: new FormControl({ value: null, disabled: true }),
      skills: new FormArray([]),

      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        }),
        permanent: new FormGroup({
          city: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          country: new FormControl('India'),
          zipcode: new FormControl(null, [Validators.required])
        })
      })
    })
  }

  get formcontrols() {
    return this.Userform.controls
  }
  get skillsArr() {
    return this.formcontrols['skills'] as FormArray
  }
  addskillscontrols() {
    let skillcontrol = new FormControl(null, [Validators.required])
    this.skillsArr.push(skillcontrol)

  }

  onusersubmit() {
    if (this.Userform.invalid) {
      this.Userform.markAllAsTouched()
    } else {
      let UserDetails = { ...this.Userform.getRawValue(), userId: Date.now().toString() }
      this.userserive.onuseradd(UserDetails)
        .subscribe({
          next: res => {
            this.snackbar.opensnackbar(res.msg)
            this.router.navigate(['/users', res.data.userId])
          },
          error: err => {
            this.snackbar.opensnackbar(err.msg)
          }
        })
    }

  }
  patchvalueinform() {
    this.userId = this.Routes.snapshot.paramMap.get('userId')!
    if (this.userId) {
      this.userserive.fetchproductById(this.userId).subscribe({
        next: res => {
          this.edituser = res
          this.isinEditMode = true
          this.Userform.patchValue(this.edituser)
          if (res.userRole === 'Candidate') {
            this.Userform.disable()
          }
          this.skillsArr.clear()
          this.edituser.skills.forEach(ele => {
            let control = new FormControl({
              value: ele,
              disabled: res.userRole === 'Candidate'
            })
            this.skillsArr.push(control)
          })
        }
      })
    }
  }

  onUpdate() {
    if (this.Userform.invalid) {
      this.Userform.markAllAsTouched()
    } else {
      let updatedobj = { ...this.Userform.getRawValue(), userId: this.userId }
      this.userserive.onupdateuser(updatedobj)
        .subscribe({
          next: res => {
            this.snackbar.opensnackbar(res.msg)
            this.router.navigate(['/users', res.data.userId])
          },
          error: err => {
            this.snackbar.opensnackbar(err.msg)
          }
        })
    }

  }

  onremoveskills(i: number) {
    this.skillsArr.removeAt(i)
  }

  canDeactivate(): boolean {
    if (this.Userform.dirty && this.isinEditMode) {
      return confirm(`Are You Sure You want To Discard The Changes !!`)
    }
    return true
  }

}
