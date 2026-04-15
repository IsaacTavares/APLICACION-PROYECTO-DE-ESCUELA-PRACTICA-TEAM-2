import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class InsumosService {

    private api = 'http://localhost:3000/api/insumos';

    constructor(private http: HttpClient) { }

    getInsumos(): Observable<any> {
        return this.http.get(this.api);
    }

    createInsumo(data: any) {
        return this.http.post(this.api, data);
    }

    updateInsumo(id: number, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    deleteInsumo(id: number) {
        return this.http.delete(`${this.api}/${id}`);
    }

    getLowStock() {
        return this.http.get<any[]>('http://localhost:3000/api/insumos/low-stock');
    }

    actualizarStock(data: any) {
        return this.http.post('http://localhost:3000/api/insumos/stock', data);
    }

}