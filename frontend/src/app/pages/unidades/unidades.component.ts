import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UnidadesMedidaService } from '../../core/services/unidades-medida.service';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
  selector: 'app-unidades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './unidades.component.html',
  styleUrls: ['./unidades.component.css']
})
export class UnidadesComponent implements OnInit {

  unidades: any[] = [];
  mostrarModal = false;
  modoEdicion = false;
  terminoBusqueda: string = '';

  nuevaUnidad: any = {
    idUnidadMedida: null,
    nombreUnidadMedida: '',
    abreviaturaUnidadMedida: ''
  };

  constructor(private service: UnidadesMedidaService, private cd: ChangeDetectorRef, private busquedaService: BusquedaService) { }

  ngOnInit() {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargarUnidades();

    this.busquedaService.setPlaceholder('Buscar unidad de medida ');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });
  }

  cargarUnidades() {
    this.service.getUnidades().subscribe((data: any[]) => {
      this.unidades = data;
      this.cd.detectChanges();
    });
  }

  getUnidadesFiltradas() {
    if (!this.terminoBusqueda) return this.unidades;

    const texto = this.terminoBusqueda.toLowerCase().trim();

    return this.unidades.filter(u => {
      const nombre = (u.nombreUnidadMedida || '').toLowerCase();
      const abreviatura = (u.abreviaturaUnidadMedida || '').toLowerCase();

      return (
        nombre.includes(texto) ||
        abreviatura.includes(texto)
      );
    });
  }

  abrirModal() {
    this.modoEdicion = false;
    this.nuevaUnidad = { nombreUnidadMedida: '', abreviaturaUnidadMedida: '' };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardarUnidad() {

    if (this.modoEdicion) {
      this.service.actualizarUnidad(this.nuevaUnidad.idUnidadMedida, this.nuevaUnidad)
        .subscribe(() => {
          alert('Unidad actualizada');
          this.cargarUnidades();
          this.cerrarModal();
        });
    } else {
      this.service.crearUnidad(this.nuevaUnidad)
        .subscribe(() => {
          alert('Unidad creada');
          this.cargarUnidades();
          this.cerrarModal();
        });
    }
  }

  editar(u: any) {
    this.modoEdicion = true;
    this.nuevaUnidad = { ...u };
    this.mostrarModal = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar unidad?')) {
      this.service.eliminarUnidad(id).subscribe({
        next: (res: any) => {
          alert(res.message || 'Unidad eliminada correctamente');
          this.cargarUnidades();
        },
        error: (err) => {
          alert(err.error.message || 'No se pudo eliminar la unidad');
        }
      });
    }
  }
}