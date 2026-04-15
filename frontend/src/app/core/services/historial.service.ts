import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {

  private API_URL = 'http://localhost:3000/api/historial';

  constructor(private http: HttpClient) { }

  getHistorial(id: number, filtros?: any) {

    let params = new HttpParams();

    if (filtros) {

      if (filtros.tipo) {
        params = params.set('tipo', filtros.tipo);
      }

      if (filtros.fechaInicio) {
        params = params.set('fechaInicio', filtros.fechaInicio);
      }

      if (filtros.fechaFin) {
        params = params.set('fechaFin', filtros.fechaFin);
      }

    }

    

    return this.http.get(`${this.API_URL}/${id}`, { params });
  }
  

}