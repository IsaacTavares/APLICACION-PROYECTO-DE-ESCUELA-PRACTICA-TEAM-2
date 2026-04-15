import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CategoriasService {
    private url = 'http://localhost:3000/categorias';   

    constructor(private http: HttpClient) { }

    getCategorias(): Observable<any> {
        return this.http.get(this.url);
    }

    crearCategoria(data: any): Observable<any> {
        return this.http.post(this.url, data);
    }

    eliminarCategoria(id: number): Observable<any> {
        return this.http.delete(`${this.url}/${id}`);
    }

    actualizarCategoria(id: number, data: any) {
        return this.http.put(`${this.url}/${id}`, data);
    }
}