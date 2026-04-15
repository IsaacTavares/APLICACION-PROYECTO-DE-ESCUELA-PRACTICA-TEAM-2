import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovimientosService } from '../../core/services/movimientos.service';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
    selector: 'app-movimiento-detalle',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './movimiento-detalle.component.html',
    styleUrls: ['./movimiento-detalle.component.css']
})
export class MovimientoDetalleComponent implements OnInit {

    movimiento: any;
    detalles: any[] = [];
    imagen: any;
    terminoBusqueda: string = '';

    constructor(
        private route: ActivatedRoute,
        private service: MovimientosService,
        private cd: ChangeDetectorRef,
        private busquedaService: BusquedaService
    ) { }

    ngOnInit() {
        this.busquedaService.setTermino('');
        this.busquedaService.setBusquedaActiva(true);
        const id = Number(this.route.snapshot.params['id']);

        console.log("ID:", id);

        this.service.getMovimientoCompleto(id).subscribe({
            next: (res) => {
                console.log("RESPUESTA BACK:", res);

                this.movimiento = res.movimiento;
                this.detalles = res.detalles;
                this.cd.detectChanges();
            },
            error: (err) => {
                console.error("ERROR:", err);
            }
        });

        this.busquedaService.setPlaceholder('Buscar insumo por nombre');

        this.busquedaService.termino$.subscribe(valor => {
            this.terminoBusqueda = valor.toLowerCase();
        });
    }

    getDetallesFiltrados() {
        return this.detalles.filter(d => {

            return !this.terminoBusqueda ||
                (d.nombreInsumo && d.nombreInsumo.toLowerCase().includes(this.terminoBusqueda));

        });
    }

}