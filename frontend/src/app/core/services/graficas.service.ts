
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({ providedIn: 'root' })
export class GraficasService {

  private url = 'http://localhost:3000/api/graficas';

  constructor(private http: HttpClient) {}

  get7Dias() {
    return this.http.get(`${this.url}/salidas/7dias`);
  }

  getMes() {
    return this.http.get(`${this.url}/salidas/mes`);
  }

  getRango(inicio: string, fin: string) {
    return this.http.get(`${this.url}/salidas/rango?inicio=${inicio}&fin=${fin}`);
  }
}