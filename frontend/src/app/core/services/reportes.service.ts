import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReportesService {

  private API = 'http://localhost:3000/api/reportes';

  constructor(private http: HttpClient) { }

  reporteGeneral(data: any) {
    return this.http.post<any[]>(`${this.API}/general`, data);
  }

  reportePorInsumo(data: any) {
    return this.http.post<any[]>(`${this.API}/insumo`, data);
  }

}