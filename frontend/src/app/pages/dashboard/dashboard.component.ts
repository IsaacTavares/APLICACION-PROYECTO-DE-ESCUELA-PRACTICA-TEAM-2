import { Component, OnInit } from '@angular/core';
import { InsumosService } from '../../core/services/insumos.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BusquedaService } from '../../core/services/busqueda.service';
import { GraficasService } from '../../core/services/graficas.service';
import { ProveedoresService } from '../../core/services/proveedores.service';
import { Chart } from 'chart.js/auto';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  lowStock: any[] = [];
  proveedores: any[] = [];
  proveedorSeleccionado: any = null;

  insumoSeleccionado: any = null;

  mostrarModalStock = false;

  terminoBusqueda: string = '';
  miniChart: any;

  usuario: any;
  rol: string = '';

  stockData: any = {
    cantidad: 0,
    lote: ''
  };

  constructor(
    private insumosService: InsumosService,
    private router: Router,
    private cd: ChangeDetectorRef,
    private busquedaService: BusquedaService,
    private graficasService: GraficasService,
    private proveedoresService: ProveedoresService
  ) { }

  ngOnInit(): void {

    console.log("Dashboard SI cargó");
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);

    this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.rol = this.usuario?.rolUsuario;
    this.cargarLowStock();

    this.busquedaService.setPlaceholder('Buscar nombre del insumo ');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });

    this.cargarGraficaMini();
    this.cargarProveedores();

  }

  irInventario() {

    if (!this.esAdmin()) {
      alert("No tienes permisos para acceder a Inventario");
      return;
    }

    this.router.navigate(['/insumos']);
  }

  esAdmin(): boolean {
    return this.rol === 'Acceso completo';
  }

  cargarLowStock() {


    this.insumosService.getLowStock().subscribe(data => {
      this.lowStock = data;
      this.cd.detectChanges();
    });
  }

  getLowStockFiltrados() {
    if (!this.terminoBusqueda) return this.lowStock;

    const texto = this.terminoBusqueda.toLowerCase().trim();

    return this.lowStock.filter(insumo => {
      return insumo.nombreInsumo.toLowerCase().includes(texto);
    });
  }

  actualizarStock(insumo: any) {

    if (!this.esAdmin()) return;

    this.insumoSeleccionado = insumo;

    this.stockData = {
      cantidad: 0
    };

    this.mostrarModalStock = true;
  }

  cerrarModalStock() {
    this.mostrarModalStock = false;
  }

  guardarStock() {

    const data = {
      idInsumo: this.insumoSeleccionado.idInsumo,
      cantidad: this.stockData.cantidad,
      tipo: 'entrada',
      idProveedor: this.stockData.idProveedor
    };

    this.insumosService.actualizarStock(data).subscribe({

      next: () => {

        alert("Stock actualizado");

        this.cerrarModalStock();
        this.cargarLowStock();

      },

      error: (err: any) => {
        console.log(err);
        alert("Error al actualizar stock");
      }

    });
    if (!this.stockData.idProveedor) {
      alert("Debes seleccionar un proveedor");
      return;
    }

  }

  cargarGraficaMini() {
    this.graficasService.get7Dias().subscribe((data: any) => {

      const labels = data.map((d: any) => {
        const fecha = new Date(d.fecha);
        return fecha.toLocaleDateString('es-MX', {
          day: '2-digit',
          month: 'short'
        });
      });

      const valores = data.map((d: any) => d.total);

      if (this.miniChart) this.miniChart.destroy();

      const canvas = document.getElementById('miniCanvas') as HTMLCanvasElement;
      const ctx = canvas.getContext('2d');

      const gradient = ctx!.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, 'rgba(52, 152, 219, 0.4)');
      gradient.addColorStop(1, 'rgba(52, 152, 219, 0)');

      this.miniChart = new Chart(ctx!, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Salidas (7 días)',
            data: valores,
            fill: true,
            backgroundColor: gradient,
            borderColor: '#3498db',
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 3,
            pointBackgroundColor: '#3498db'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              display: true
            },
            tooltip: {
              enabled: true,
              callbacks: {
                label: function (context) {
                  return `Salidas: ${context.raw}`;
                }
              }
            }
          },

          scales: {
            x: {
              display: true,
              grid: { display: false }
            },
            y: {
              display: true,
              beginAtZero: true
            }
          }
        }
      });

    });
  }

  cargarProveedores() {
    this.proveedoresService.getProveedores().subscribe(data => {
      this.proveedores = data;
    });
  }


  getImagen(img: string) {
    return `http://localhost:3000/uploads/insumos/${img}`;
  }

  irGraficas() {
    this.router.navigate(['/graficas']);
  }

  stockValido(): boolean {
    return (
      this.stockData.cantidad > 0 &&
      this.stockData.idProveedor
    );
  }
}