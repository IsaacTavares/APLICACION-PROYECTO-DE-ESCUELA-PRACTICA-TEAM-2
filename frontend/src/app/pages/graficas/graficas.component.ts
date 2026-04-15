import { Component, OnInit } from '@angular/core';
import { GraficasService } from '../../core/services/graficas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
    selector: 'app-graficas',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './graficas.component.html',
    styleUrl: './graficas.component.css'
})
export class GraficasComponent implements OnInit {

    chart: any;
    fechaInicio = '';
    fechaFin = '';
    fechaHoy: string = '';

    tipoSeleccion = '';
    rangoTexto = '';

    constructor(private service: GraficasService, private busquedaService: BusquedaService) { }

    ngOnInit() {

        const hoy = new Date();

        this.fechaHoy = hoy.toISOString().split('T')[0];
        this.busquedaService.setTermino('');
        this.busquedaService.setPlaceholder('Búsqueda no disponible');
        this.busquedaService.setBusquedaActiva(false);
    }

    ngOnDestroy() {
        this.busquedaService.setBusquedaActiva(true);
    }

    crearGrafica(data: any[]) {

        const labels = data.map(d => d.fecha);
        const valores = data.map(d => d.total);

        if (this.chart) this.chart.destroy();

        this.chart = new Chart('canvas', {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Salidas',
                    data: valores,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2,
                    pointRadius: 2,
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    cargar7Dias() {

        const hoy = new Date();
        const inicio = new Date();
        inicio.setDate(hoy.getDate() - 7);

        this.tipoSeleccion = '7dias';
        this.rangoTexto = `Mostrando del ${this.formatearFecha(inicio)} al ${this.formatearFecha(hoy)}`;

        this.service.get7Dias().subscribe((data: any) => {
            this.crearGrafica(data);
        });
    }

    cargarMes() {

        const hoy = new Date();
        const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

        this.tipoSeleccion = 'mes';
        this.rangoTexto = `Mostrando del ${this.formatearFecha(inicio)} al ${this.formatearFecha(hoy)}`;

        this.service.getMes().subscribe((data: any) => {
            this.crearGrafica(data);
        });
    }

    cargarRango() {

        if (!this.fechaInicio || !this.fechaFin) {
            alert("Selecciona ambas fechas");
            return;
        }

        if (this.fechaInicio > this.fechaFin) {
            alert("La fecha de inicio no puede ser mayor que la final");
            return;
        }

        this.tipoSeleccion = 'rango';
        this.rangoTexto = `Mostrando del ${this.fechaInicio} al ${this.fechaFin}`;

        this.service.getRango(this.fechaInicio, this.fechaFin)
            .subscribe((data: any) => {
                if (data.length === 0) {
                    alert("No hay datos en ese rango");
                    return;
                }
                this.crearGrafica(data);
            });
    }

    exportarImagen() {
        const link = document.createElement('a');
        link.href = this.chart.toBase64Image();
        link.download = 'grafica.png';
        link.click();
    }

    onFechaInicioChange() {
        if (this.fechaFin && this.fechaFin < this.fechaInicio) {
            this.fechaFin = '';
        }
    }

    formatearFecha(fecha: Date): string {
        return fecha.toISOString().split('T')[0];
    }
}