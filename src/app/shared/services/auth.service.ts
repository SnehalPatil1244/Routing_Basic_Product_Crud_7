import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ILogin, ISingIn } from '../models/auth';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  auth_Base_Url: string = environment.authbaseurl
  isLogging$ : Subject<string> = new Subject<string>();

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
  gettoken(): string | null {
    return localStorage.getItem('token')
  }

  getuserRole(): string | null {
    return localStorage.getItem('userRole')
  }

  LogOut() {
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
  }

}
