import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  login(data:any){
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }

  getDashboard(){
    return this.http.get(`${this.apiUrl}/reportes/dashboard`);
  }

  getInsumos(){
    return this.http.get(`${this.apiUrl}/insumos`);
  }

  getMovimientos(){
    return this.http.get(`${this.apiUrl}/movimientos`);
  }

}
