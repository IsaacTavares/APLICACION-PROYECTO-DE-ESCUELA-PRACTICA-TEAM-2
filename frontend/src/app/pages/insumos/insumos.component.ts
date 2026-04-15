import { Component, OnInit, ChangeDetectorRef, ElementRef, HostListener, ViewChild } from '@angular/core';
import { InsumosService } from '../../core/services/insumos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CategoriasService } from '../../core/services/categorias.service';
import { UnidadesMedidaService } from '../../core/services/unidades-medida.service';
import { BusquedaService } from '../../core/services/busqueda.service';
import { ProveedoresService } from '../../core/services/proveedores.service';


@Component({
  selector: 'app-insumos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insumos.component.html',
  styleUrl: './insumos.component.css'
})
export class InsumosComponent implements OnInit {

  insumos: any[] = [];
  categorias: any[] = [];
  unidades: any[] = [];
  proveedores: any[] = [];

  mostrarDetalle = false;
  insumoDetalle: any = null;

  @ViewChild('detalleModal') detalleModal!: ElementRef;

  imagen: any;

  terminoBusqueda: string = '';

  filtroCategoria: number | null = null;

  ordenStock: 'asc' | 'desc' | null = null;

  modoEdicion = false;
  idEditar: number | null = null;

  mostrarModal = false;

  nuevoInsumo: any = {
    codigoInsumo: '',
    nombreInsumo: '',
    descripcionInsumo: '',
    stockActualInsumo: 0,
    stockMinimoInsumo: 0,
    idCategoria: null,
    idUnidadMedida: null,
    idTipoInsumo: null
  };

  mostrarModalStock = false;

  insumoSeleccionado: any = null;
  rol: string = '';

  stockData: any = {
    cantidad: 0,
    lote: ''
  };

  archivo: any;

  constructor(
    private insumoService: InsumosService,
    private cd: ChangeDetectorRef,
    private categoriasService: CategoriasService,
    private unidadesService: UnidadesMedidaService,
    private proveedoresService: ProveedoresService,
    private busquedaService: BusquedaService,
    private eRef: ElementRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargarInsumos();
    this.cargarCategorias();
    this.cargarUnidades();
    this.cargarProveedores();

    this.busquedaService.setPlaceholder('Buscar código o nombre de insumo');


    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });

    const user = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.rol = user.rolUsuario || '';
  }

  @HostListener('document:click', ['$event'])
  clickFuera(event: MouseEvent) {

    if (!this.mostrarDetalle) return;

    if (this.detalleModal &&
      !this.detalleModal.nativeElement.contains(event.target)) {

      this.mostrarDetalle = false;
    }
  }

  cargarProveedores() {
    this.proveedoresService.getProveedores().subscribe(data => {
      this.proveedores = data;
      this.cd.detectChanges();
    });
  }

  getInsumosFiltrados() {

    // Se filtra la lista original de insumos
    let resultado = this.insumos.filter(i => {

      // Filtro por categoría (si hay una seleccionada)
      const coincideCategoria =
        !this.filtroCategoria || i.idCategoria == this.filtroCategoria;

      // Filtro por búsqueda (nombre o código)
      const coincideBusqueda =
        !this.terminoBusqueda ||
        i.nombreInsumo.toLowerCase().includes(this.terminoBusqueda) ||
        i.codigoInsumo.toLowerCase().includes(this.terminoBusqueda);

      // Solo se incluyen los que cumplen ambos filtros
      return coincideCategoria && coincideBusqueda;
    });

    // Ordenar por stock de menor a mayor
    if (this.ordenStock === 'asc') {
      resultado.sort((a, b) => a.stockActualInsumo - b.stockActualInsumo);
    }

    // Ordenar por stock de mayor a menor
    if (this.ordenStock === 'desc') {
      resultado.sort((a, b) => b.stockActualInsumo - a.stockActualInsumo);
    }

    // Se retorna el resultado final filtrado y ordenado
    return resultado;
  }

  toggleOrden() {
    if (this.ordenStock === 'asc') {
      this.ordenStock = 'desc';
    } else {
      this.ordenStock = 'asc';
    }
  }

  setOrden(tipo: 'asc' | 'desc') {
    this.ordenStock = tipo;
  }

  cargarInsumos() {
    this.insumoService.getInsumos().subscribe((data: any) => {
      this.insumos = data;
      console.log('Insumos cargados', this.insumos);

      // #### IMPORTANTE #######
      this.cd.detectChanges();
    });
  }

  cargarUnidades() {
    this.unidadesService.getUnidades().subscribe((data: any[]) => {
      this.unidades = data;
      this.cd.detectChanges();
    });
  }



  cargarCategorias() {
    this.categoriasService.getCategorias().subscribe(data => {
      this.categorias = data;
      this.cd.detectChanges();
    });
  }



  getNombreCategoria(idCategoria: number) {
    const cat = this.categorias.find(c => c.idCategoria === idCategoria);
    return cat ? cat.nombreCategoria : '';
  }

  eliminar(id: number) {
    if (this.esSoloLectura()) {
      alert("No tienes permisos para esta acción");
      return;
    }

    if (!confirm("¿Eliminar insumo?")) return;

    this.insumoService.deleteInsumo(id).subscribe({
      next: () => {
        alert("Insumo eliminado correctamente");
        this.cargarInsumos();
      },

      error: (err) => {

        const msg = err.error?.message;

        if (msg) {
          alert(msg);
        } else {
          alert("No se pudo eliminar el insumo");
        }

        console.log(err);
      }
    });
  }

  editar(insumo: any) {

    console.log("INSUMO EDITAR:", insumo);
    console.log(typeof insumo.idTipoInsumo, insumo.idTipoInsumo);

    this.modoEdicion = true;
    this.idEditar = insumo.idInsumo;

    this.cargarProveedores();

    this.nuevoInsumo = {
      codigoInsumo: insumo.codigoInsumo,
      nombreInsumo: insumo.nombreInsumo,
      descripcionInsumo: insumo.descripcionInsumo,
      stockActualInsumo: insumo.stockActualInsumo,
      stockMinimoInsumo: insumo.stockMinimoInsumo,
      idCategoria: insumo.idCategoria,
      idUnidadMedida: insumo.idUnidadMedida,
      idTipoInsumo: Number(insumo.idTipoInsumo),
      idProveedor: Number(insumo.idProveedor),
      imagenInsumo: insumo.imagenInsumo
    };

    this.mostrarModal = true;

    if (this.esSoloLectura()) {
      alert("No tienes permisos para esta acción");
      return;
    }

  }

  actualizarStock(insumo: any) {

    this.insumoSeleccionado = insumo;

    this.stockData = {
      cantidad: 0,
      lote: insumo.codigoInsumo
    };

    this.mostrarModalStock = true;
  }

  cerrarModalStock() {
    this.mostrarModalStock = false;
  }


  restablecerStockForm() {
    this.stockData = {
      cantidad: 0,
      lote: this.insumoSeleccionado?.codigoInsumo || ''
    };
  }

  abrirModal() {

    this.limpiarFormulario();
    this.modoEdicion = false;
    this.idEditar = null;
    this.mostrarModal = true;

  }

  cerrarModal() {
    this.mostrarModal = false;
    this.limpiarFormulario();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert("Solo se permiten archivos de imagen (jpg, png, jpeg, etc)");
      event.target.value = '';
      this.archivo = null;
      return;
    }

    const extensionesValidas = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    const extension = file.name.split('.').pop().toLowerCase();

    if (!extensionesValidas.includes(extension)) {
      alert("Formato no permitido. Usa: jpg, jpeg, png, gif, webp");
      event.target.value = '';
      this.archivo = null;
      return;
    }

    this.archivo = file;
  }

  limpiarFormulario() {

    this.nuevoInsumo = {
      codigoInsumo: '',
      nombreInsumo: '',
      descripcionInsumo: '',
      stockActualInsumo: 0,
      stockMinimoInsumo: 0,
      idCategoria: null,
      idTipoInsumo: null,
      idUnidadMedida: null,
      idProveedor: null
    };

    this.archivo = null;

  }

  guardarStock() {

    const data = {
      idInsumo: this.insumoSeleccionado.idInsumo,
      cantidad: this.stockData.cantidad,
      tipo: 'entrada'
    };

    this.insumoService.actualizarStock(data).subscribe({

      next: () => {

        alert("Stock actualizado");

        this.cerrarModalStock();
        this.cargarInsumos();

      },

      error: (err: any) => {
        console.log(err);
        alert("Error al actualizar stock");
      }

    });

  }

  verDetalle(insumo: any) {
    this.insumoDetalle = insumo;
    this.mostrarDetalle = true;
  }

  cerrarDetalle() {
    this.mostrarDetalle = false;
    this.insumoDetalle = null;
  }

  verHistorial(insumo: any) {
    this.router.navigate(['/historial', insumo.idInsumo]);
  }


  guardarInsumo() {

    // Si no está en modo edición y no hay imagen, se bloquea
    if (!this.modoEdicion && !this.archivo) {
      alert("La imagen es obligatoria");
      return;
    }

    // Validación de campos obligatorios
    if (!this.nuevoInsumo.codigoInsumo ||
      !this.nuevoInsumo.nombreInsumo ||
      !this.nuevoInsumo.idCategoria ||
      !this.nuevoInsumo.idUnidadMedida ||
      !this.nuevoInsumo.idTipoInsumo ||
      !this.nuevoInsumo.idProveedor) {

      alert("Todos los campos son obligatorios");
      return;
    }

    // Se crea FormData para enviar datos + imagen
    const formData = new FormData();

    // Se agregan todos los campos del insumo
    formData.append("codigoInsumo", this.nuevoInsumo.codigoInsumo);
    formData.append("nombreInsumo", this.nuevoInsumo.nombreInsumo);
    formData.append("descripcionInsumo", this.nuevoInsumo.descripcionInsumo);
    formData.append("stockActualInsumo", this.nuevoInsumo.stockActualInsumo);
    formData.append("stockMinimoInsumo", this.nuevoInsumo.stockMinimoInsumo);
    formData.append("idCategoria", this.nuevoInsumo.idCategoria);
    formData.append("idUnidadMedida", this.nuevoInsumo.idUnidadMedida);
    formData.append("idTipoInsumo", this.nuevoInsumo.idTipoInsumo);
    formData.append("idProveedor", this.nuevoInsumo.idProveedor);

    // Se agrega la imagen si existe
    if (this.archivo) {
      formData.append("imagen", this.archivo);
    }

    // Si está en modo edición → actualiza
    if (this.modoEdicion) {

      this.insumoService.updateInsumo(this.idEditar!, formData).subscribe({

        next: () => {
          alert("Insumo actualizado correctamente");
          this.cerrarModal();
          this.cargarInsumos();
        },

        error: (err) => {
          alert("Error al actualizar insumo");
          console.log("ERROR UPDATE:", err);
        }

      });

    }

    // Si no crea un nuevo insumo
    else {

      this.insumoService.createInsumo(formData).subscribe({

        next: () => {
          alert("Insumo creado correctamente");
          this.cerrarModal();
          this.cargarInsumos();
        },

        error: (err) => {

          // Validación de duplicados
          if (err.error.code === "ER_DUP_ENTRY") {
            alert("El código del insumo ya existe");
          } else {
            alert("Error al crear el insumo");
          }

          console.error(err);

        }

      });

    }

  }
  esSoloLectura(): boolean {
    return this.rol === 'Solo lectura' || this.rol === 'Bajas y lectura';
  }

}