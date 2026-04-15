import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { InsumosService } from '../../core/services/insumos.service';
import { MovimientosService } from '../../core/services/movimientos.service';
import { CategoriasService } from '../../core/services/categorias.service';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
    selector: 'app-movimiento-insumos',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './movimiento-insumos.component.html',
    styleUrl: './movimiento-insumos.component.css'
})
export class MovimientoInsumosComponent implements OnInit {

    insumos: any[] = [];
    idMovimiento!: number;
    categorias: any[] = [];
    filtroCategoria: number | null = null;

    cantidades: any = {};

    cantidad = 0;
    insumoSeleccionado: any = null;

    terminoBusqueda: string = '';
    insumosSinCategoria: any[] = [];
    errorCantidad: string = '';

    constructor(
        private route: ActivatedRoute,
        private insumoService: InsumosService,
        private movService: MovimientosService,
        private router: Router,
        private cd: ChangeDetectorRef,
        private categoriasService: CategoriasService,
        private busquedaService: BusquedaService
    ) { }

    ngOnInit() {
        this.busquedaService.setTermino('');
        this.busquedaService.setBusquedaActiva(true);
        this.idMovimiento = Number(this.route.snapshot.params['id']);

        this.insumoService.getInsumos().subscribe(data => {
            console.log("INSUMOS:", data);
            this.insumos = [...data];

            this.cd.detectChanges();
        });

        this.categoriasService.getCategorias().subscribe(data => {
            this.categorias = data;
            this.cd.detectChanges();
        });

        this.busquedaService.setPlaceholder('Buscar por nombre de insumo');

        this.busquedaService.termino$.subscribe(valor => {
            this.terminoBusqueda = valor.toLowerCase();
        });
    }

    get getInsumoFiltrados() {
        const filtrados = this.insumos.filter(insumo => {
            const categoriaOk = !this.filtroCategoria || insumo.idCategoria === this.filtroCategoria;
            const nombreOk = !this.terminoBusqueda || insumo.nombreInsumo.toLowerCase().includes(this.terminoBusqueda);
            return categoriaOk && nombreOk;
        });

        this.insumosSinCategoria = this.insumos.filter(insumo =>
            this.filtroCategoria && insumo.idCategoria !== this.filtroCategoria
        );

        return filtrados;
    }

    seleccionar(insumo: any) {
        this.insumoSeleccionado = insumo;
        this.cantidad = this.cantidades[insumo.idInsumo] || 0;
    }

    agregar() {

        if (!Number.isInteger(this.cantidad)) {
            alert("Solo se permiten números enteros");
            return;
        }

        if (this.cantidad < 1) {
            alert("La cantidad mínima es 1");
            return;
        }

        const yaAgregado = this.cantidades[this.insumoSeleccionado.idInsumo] || 0;
        const stockDisponible = this.insumoSeleccionado.stockActualInsumo + yaAgregado;

        if (this.cantidad > stockDisponible) {
            alert(`Stock insuficiente. Máximo permitido: ${stockDisponible}`);
            return;
        }

        this.cantidades[this.insumoSeleccionado.idInsumo] = this.cantidad;

        this.cantidades = { ...this.cantidades };

        this.insumoSeleccionado = null;
        this.cantidad = 0;
    }

    async confirmarInsumos() {

        if (Object.keys(this.cantidades).length === 0) {
            alert("No hay insumos seleccionados");
            return;
        }

        const confirmar = confirm("¿Deseas guardar los insumos seleccionados?");
        if (!confirmar) return;

        try {

            for (let idInsumo in this.cantidades) {
                const cantidad = this.cantidades[idInsumo];

                const insumo = this.insumos.find(i => i.idInsumo == idInsumo);

                // 🔥 DESCONTAR VISUALMENTE
                if (insumo) {
                    insumo.stockActualInsumo -= cantidad;
                }

                await firstValueFrom(
                    this.movService.agregarInsumo({
                        idMovimiento: this.idMovimiento,
                        idInsumo: Number(idInsumo),
                        cantidad: cantidad
                    })
                );
            }

            alert("Insumos guardados correctamente");

            // 🔥 LIMPIAR
            this.cantidades = {};

            // 🔥 FORZAR REFRESH
            this.cd.detectChanges();

        } catch (error) {
            alert("Error al guardar");
            console.error(error);
        }
    }

    volver() {
        if (this.tienePendientes()) {
            alert("Tienes insumos sin confirmar");
            return;
        }

        this.router.navigate(['/movimientos']);
    }

    tienePendientes(): boolean {
        return Object.keys(this.cantidades).length > 0;
    }

    eliminarInsumo(insumo: any) {
        const cantidad = this.cantidades[insumo.idInsumo];
        if (!cantidad) return;

        this.movService.eliminarInsumo(insumo.idInsumo).subscribe(() => {
            insumo.stockActualInsumo += cantidad;
            delete this.cantidades[insumo.idInsumo];
            alert("Eliminado");
        });
    }

    validarCantidad() {

        const valor = this.cantidad;

        if (valor && !Number.isInteger(Number(valor))) {
            this.errorCantidad = 'Solo se permiten números enteros';
            return;
        }

        if (isNaN(valor)) {
            this.errorCantidad = 'Valor inválido';
            return;
        }

        if (valor < 1) {
            this.errorCantidad = 'La cantidad mínima es 1';
            return;
        }

        if (this.insumoSeleccionado) {

            const yaAgregado = this.cantidades[this.insumoSeleccionado.idInsumo] || 0;
            const stockDisponible = this.insumoSeleccionado.stockActualInsumo + yaAgregado;

            if (valor > stockDisponible) {
                this.errorCantidad = `Máximo disponible: ${stockDisponible}`;
                return;
            }
        }

        this.errorCantidad = '';
    }
}