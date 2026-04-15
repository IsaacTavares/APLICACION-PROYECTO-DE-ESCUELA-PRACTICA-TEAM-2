import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InsumosService } from '../../core/services/insumos.service';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BusquedaService } from '../../core/services/busqueda.service';
import { CategoriasService } from '../../core/services/categorias.service';

@Component({
  selector: 'app-low-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './low-stock.component.html',
  styleUrl: './low-stock.component.css'
})
export class LowStockComponent implements OnInit {

  insumos: any[] = [];
  categorias: any[] = [];
  filtroCategoria: number | null = null;
  mostrarModalStock = false;

  terminoBusqueda: string = '';

  insumoSeleccionado: any = null;
  stockData: any = {
    cantidad: 0
  };

  constructor(
    private insumosService: InsumosService,
    private cd: ChangeDetectorRef,
    private busquedaService: BusquedaService,
    private categoriasService: CategoriasService
  ) { }

  ngOnInit() {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargar();
    this.cargarCategorias();

    this.busquedaService.setPlaceholder('Buscar nombre de insumo');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });
  }

  cargarCategorias() {
    this.categoriasService.getCategorias().subscribe(data => {
      this.categorias = data;
      this.cd.detectChanges();
    });
  }

  cargar() {
    this.insumosService.getLowStock().subscribe(data => {
      this.insumos = data;
      this.cd.detectChanges();
    });
  }

  actualizarStock(insumo: any) {
    console.log("CLICK", insumo);

    this.insumoSeleccionado = insumo;

    this.stockData = {
      cantidad: 0
    };

    this.mostrarModalStock = true;

    console.log("MODAL:", this.mostrarModalStock);
  }

  cerrarModalStock() {
    this.mostrarModalStock = false;
  }

  getInsumosFiltrados() {
    return this.insumos.filter(i => {

      const coincideBusqueda =
        !this.terminoBusqueda ||
        i.nombreInsumo.toLowerCase().includes(this.terminoBusqueda);

      const coincideCategoria =
        !this.filtroCategoria || i.idCategoria == this.filtroCategoria;

      return coincideBusqueda && coincideCategoria;
    });
  }


  guardarStock() {

    const data = {
      idInsumo: this.insumoSeleccionado.idInsumo,
      cantidad: this.stockData.cantidad,
      tipo: 'entrada'
    };

    this.insumosService.actualizarStock(data).subscribe({

      next: () => {
        alert("Stock actualizado");
        this.cerrarModalStock();
        this.cargar();
      },

      error: (err: any) => {
        console.log(err);
        alert("Error al actualizar stock");
      }

    });
  }


}