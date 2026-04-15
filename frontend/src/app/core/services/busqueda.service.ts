import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BusquedaService {

  private termino = new BehaviorSubject<string>('');
  termino$ = this.termino.asObservable();

  private placeholderSource = new BehaviorSubject<string>('Buscar...');
  placeholder$ = this.placeholderSource.asObservable();

  setBusqueda(valor: string) {
    this.termino.next(valor);
  }

  setPlaceholder(texto: string) {
    this.placeholderSource.next(texto);
  }

  private activa = new BehaviorSubject<boolean>(true);
  activa$ = this.activa.asObservable();

  setBusquedaActiva(valor: boolean) {
    this.activa.next(valor);
  }

  setTermino(valor: string) {
    this.termino.next(valor);
  }

}