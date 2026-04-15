import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedoresService } from '../../core/services/proveedores.service';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css']
})
export class ProveedoresComponent implements OnInit {

  proveedores: any[] = [];
  mostrarModal = false;
  modoEdicion = false;
  terminoBusqueda: string = '';

  nuevoProveedor: any = {
    codigoProveedor: '',
    nombreProveedor: '',
    apellidoPaternoProveedor: '',
    apellidoMaternoProveedor: ''
  };

  constructor(private proveedoresService: ProveedoresService, private cd: ChangeDetectorRef, private busquedaService: BusquedaService) { }

  ngOnInit() {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargarProveedores();

    this.busquedaService.setPlaceholder('Buscar código o nombre de proveedor');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });

  }

  getProveedoresFiltrados() {
    return this.proveedores.filter(p => {

      const coincideBusqueda =
        !this.terminoBusqueda ||
        p.codigoProveedor.toLowerCase().includes(this.terminoBusqueda) ||
        p.nombreProveedor.toLowerCase().includes(this.terminoBusqueda) ||
        p.apellidoPaternoProveedor.toLowerCase().includes(this.terminoBusqueda) ||
        p.apellidoMaternoProveedor.toLowerCase().includes(this.terminoBusqueda);

      return coincideBusqueda;
    });
  }

  cargarProveedores() {
    this.proveedoresService.getProveedores().subscribe(data => {
      this.proveedores = data;
      this.cd.detectChanges();
    });
  }

  abrirModal() {
    this.modoEdicion = false;
    this.nuevoProveedor = {
      codigoProveedor: '',
      nombreProveedor: '',
      apellidoPaternoProveedor: '',
      apellidoMaternoProveedor: ''
    };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardarProveedor() {

    if (this.modoEdicion) {
      this.proveedoresService.actualizarProveedor(this.nuevoProveedor.idProveedor, this.nuevoProveedor)
        .subscribe(() => {
          alert('Proveedor actualizado correctamente'); 
          this.cargarProveedores();
          this.cerrarModal();
        });
    } else {
      this.proveedoresService.crearProveedor(this.nuevoProveedor)
        .subscribe(() => {
          alert('Proveedor agregado correctamente'); 
          this.cargarProveedores();
          this.cerrarModal();
        });
    }

  }

  editar(p: any) {
    this.modoEdicion = true;
    this.nuevoProveedor = { ...p };
    this.mostrarModal = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar proveedor?')) {
      this.proveedoresService.eliminarProveedor(id).subscribe({
        next: (res: any) => {
          alert(res.message || 'Proveedor eliminado correctamente');
          this.cargarProveedores();
        },
        error: (err) => {
          alert(err.error.message || 'No se pudo eliminar el proveedor');
        }
      });
    }
  }

  getNombreCompleto(p: any) {
    return `${p.nombreProveedor} ${p.apellidoPaternoProveedor} ${p.apellidoMaternoProveedor}`;
  }
}