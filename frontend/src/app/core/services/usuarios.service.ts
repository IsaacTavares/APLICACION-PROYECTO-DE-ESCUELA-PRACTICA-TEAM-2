import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private api = 'http://localhost:3000/api/usuarios';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.api);
  }

  createUsuario(usuario: Usuario) {
    return this.http.post(this.api, usuario);
  }

  updateUsuario(id: number, usuario: Usuario) {
    return this.http.put(`${this.api}/${id}`, usuario);
  }

  deleteUsuario(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}