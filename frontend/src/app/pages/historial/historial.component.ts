import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HistorialService } from '../../core/services/historial.service';
import { BusquedaService } from '../../core/services/busqueda.service';



import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css']
})
export class HistorialComponent implements OnInit {

  historial: any[] = [];
  idInsumo!: number;

  filtros: any = {
    tipo: '',
    fechaInicio: '',
    fechaFin: ''
  };

  busquedaRealizada: boolean = false;
  mostrarMensajeInicial: boolean = true;

  fechaMax: string = '';

  cargando: boolean = false;
  nombreInsumo: string = '';

  constructor(
    private route: ActivatedRoute,
    private historialService: HistorialService,
    private cd: ChangeDetectorRef,
    private busquedaService: BusquedaService
  ) { }

  ngOnInit(): void {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(false);
    this.busquedaService.setPlaceholder('Búsqueda no disponible');
    this.idInsumo = this.route.snapshot.params['id'];
    this.nombreInsumo = this.route.snapshot.params['nombre'];
    const hoy = new Date();
    this.fechaMax = hoy.toISOString().split('T')[0];


  }

  cargarHistorial(): void {
    this.cargando = true;
    this.busquedaRealizada = true;
    this.mostrarMensajeInicial = false;

    this.historialService.getHistorial(this.idInsumo, this.filtros)
      .subscribe({
        next: (res: any) => {
          this.historial = res;

          if (res.length > 0) {
            this.nombreInsumo = res[0].nombreInsumo;
          }

          this.cargando = false;
        },
        error: (err) => {
          console.error(err);
          this.cargando = false;
        }
      });
  }
  filtrar(): void {

    if (!this.filtros.tipo && !this.filtros.fechaInicio && !this.filtros.fechaFin) {
      alert('Selecciona al menos un filtro');
      return;
    }

    if (this.filtros.fechaInicio && this.filtros.fechaFin) {

      const inicio = new Date(this.filtros.fechaInicio);
      const fin = new Date(this.filtros.fechaFin);

      if (fin < inicio) {
        alert('La fecha final no puede ser menor que la inicial');
        return;
      }
    }

    this.cargarHistorial();
  }

  limpiarFiltros(): void {
    this.filtros = {
      tipo: '',
      fechaInicio: '',
      fechaFin: ''
    };
    this.historial = [];
  }

  getTipoClase(tipo: string): string {
    return tipo === 'entrada' ? 'entrada' : 'salida';
  }

}