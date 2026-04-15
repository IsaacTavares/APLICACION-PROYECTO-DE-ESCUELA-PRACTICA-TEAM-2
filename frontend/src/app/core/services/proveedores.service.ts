import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProveedoresService {

  private API = 'http://localhost:3000/api/proveedores';

  constructor(private http: HttpClient) {}

  getProveedores() {
    return this.http.get<any[]>(this.API);
  }

  crearProveedor(data: any) {
    return this.http.post(this.API, data);
  }

  actualizarProveedor(id: number, data: any) {
    return this.http.put(`${this.API}/${id}`, data);
  }

  eliminarProveedor(id: number) {
    return this.http.delete(`${this.API}/${id}`);
  }
}