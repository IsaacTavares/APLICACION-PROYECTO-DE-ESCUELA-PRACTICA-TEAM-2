import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { MovimientosService } from '../../core/services/movimientos.service';
import { BusquedaService } from '../../core/services/busqueda.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimientos.component.html',
  styleUrl: './movimientos.component.css'
})
export class MovimientosComponent implements OnInit {

  movimientos: any[] | null = null;
  mostrarModal = false;

  loading = true;

  terminoBusqueda: string = '';

  usuario: any;
  rol: string = '';


  nuevo = {
    folio: '',
    cliente: '',
    telefono: ''
  };

  constructor(
    private service: MovimientosService,
    private router: Router,
    private cd: ChangeDetectorRef,
    private busquedaService: BusquedaService
  ) { }

  ngOnInit(): void {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargar();

    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.rol = this.usuario?.rolUsuario;

    this.busquedaService.setPlaceholder('Buscar por folio o cliente');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });

  }

  getMovimientosFiltrados() {
    if (!this.movimientos) return [];

    return this.movimientos.filter(m => {
      return !this.terminoBusqueda ||
        (m.folio && m.folio.toLowerCase().includes(this.terminoBusqueda)) ||
        (m.cliente && m.cliente.toLowerCase().includes(this.terminoBusqueda));
    });
  }

  cargar() {
    console.log("Cargando movimientos...");

    this.movimientos = null;

    this.service.getMovimientos().subscribe({
      next: (data) => {
        console.log("DATA:", data);
        this.movimientos = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error("ERROR:", err);
        this.movimientos = [];
      }
    });
  }

  crear() {

    const user = JSON.parse(localStorage.getItem("usuario") || "{}");

    const data = {
      ...this.nuevo,
      idUsuario: user?.idUsuario
    };

    this.service.createMovimiento(data).subscribe({
      next: () => {
        alert("Movimiento creado");
        this.mostrarModal = false;
        this.resetFormulario();
        this.cargar();
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        alert("Error");
      }
    });
  }

  irInsumos(m: any) {
    this.router.navigate(['/movimiento-insumos', m.idMovimiento]);
  }

  verDetalle(m: any) {
    this.router.navigate(['/movimiento-detalle', m.idMovimiento]);
  }

  eliminar(id: any) {

    const idNum = Number(id);

    if (!idNum) {
      alert("ID inválido");
      return;
    }

    if (!confirm("¿Eliminar este movimiento?")) return;

    this.service.deleteMovimiento(idNum).subscribe({
      next: () => {
        alert("Eliminado");
        this.cargar();
      },
      error: (err) => {
        console.error(err);
        alert("Error al eliminar");
      }
    });
  }
  puedeEditar(): boolean {
    return this.rol === 'Acceso completo' || this.rol === 'Bajas y lectura';
  }

  resetFormulario() {
    this.nuevo = {
      folio: '',
      cliente: '',
      telefono: ''
    };
  }
}