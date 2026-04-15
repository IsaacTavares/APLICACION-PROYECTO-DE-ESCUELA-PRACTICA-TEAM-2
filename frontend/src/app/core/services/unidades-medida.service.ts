import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UnidadesMedidaService {

    private url = 'http://localhost:3000/unidades';

    constructor(private http: HttpClient) { }

    getUnidades() {
        return this.http.get<any[]>(this.url);
    }

    crearUnidad(data: any) {
        return this.http.post(this.url, data);
    }

    actualizarUnidad(id: number, data: any) {
        return this.http.put(`${this.url}/${id}`, data);
    }

    eliminarUnidad(id: number) {
        return this.http.delete(`${this.url}/${id}`);
    }
}