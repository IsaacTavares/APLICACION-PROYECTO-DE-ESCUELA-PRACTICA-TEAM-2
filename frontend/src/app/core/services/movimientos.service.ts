import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class MovimientosService {

    private api = 'http://localhost:3000/api/movimientos';

    constructor(private http: HttpClient) { }

    getMovimientos(): Observable<any[]> {
        return this.http.get<any[]>(this.api);
    }

    createMovimiento(data: any) {
        return this.http.post(this.api, data);
    }

    getDetalle(id: number): Observable<any[]> {
        return this.http.get<any[]>(`${this.api}/${id}`);
    }

    agregarInsumo(data: any) {
        return this.http.post(`${this.api}/detalle`, data);
    }

    eliminarInsumo(id: number) {
        return this.http.delete(`${this.api}/detalle/${id}`);
    }

    deleteMovimiento(id: number) {
        return this.http.delete(`${this.api}/${id}`);
    }

    getMovimientoCompleto(id: number) {
        return this.http.get<any>(`${this.api}/${id}/completo`);
    }
}