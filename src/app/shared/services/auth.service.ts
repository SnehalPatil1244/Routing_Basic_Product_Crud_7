import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ILogin, ISingIn } from '../models/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  auth_Base_Url: string = environment.authbaseurl

  constructor(private http: HttpClient) { }

  login(userdetails: ILogin) {
    let login_Url = `${this.auth_Base_Url}/api/auth/login`
    return this.http.post<any>(login_Url, userdetails)
  }
  SingIn(userdetails: ISingIn) {
    let SingIn_Url = `${this.auth_Base_Url}/api/auth/register`
    return this.http.post<any>(SingIn_Url, userdetails)
  }

  saveToken(token: string) {
    localStorage.setItem('token', token)
  }
  saveuserRole(userRole: string) {
    localStorage.setItem('userRole', userRole)
  }
  gettoken() {
    localStorage.getItem('token')
  }

  getuserRole() {
    localStorage.getItem('userRole')
  }

  LogOut(){
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
  }

}
