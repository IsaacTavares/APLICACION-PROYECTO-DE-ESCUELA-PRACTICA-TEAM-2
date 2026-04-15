import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BusquedaService } from '../../core/services/busqueda.service';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';


import { ReportesService } from '../../core/services/reportes.service';
import { InsumosService } from '../../core/services/insumos.service';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.css'
})
export class ReportesComponent implements OnInit {

  fechaInicio: string = '';
  fechaFin: string = '';
  idInsumo: number = 0;

  fechaInicioGeneral: string = '';
  fechaFinGeneral: string = '';

  fechaInicioInsumo: string = '';
  fechaFinInsumo: string = '';

  reporteGeneral: any[] = [];
  reporteInsumo: any[] = [];

  insumos: any[] = [];

  hoy: string = new Date().toISOString().split('T')[0];

  constructor(
    private service: ReportesService,
    private insumoService: InsumosService,
    private cd: ChangeDetectorRef,
    private busquedaService: BusquedaService
  ) { }

  ngOnInit() {
    this.busquedaService.setTermino('');
    this.insumoService.getInsumos().subscribe(data => {
      this.insumos = data;
    });

    this.busquedaService.setBusquedaActiva(false);
    this.busquedaService.setPlaceholder('Búsqueda no disponible');
  }

  generarGeneral() {

    // Validación: ambas fechas deben existir
    if (!this.fechaInicioGeneral || !this.fechaFinGeneral) {
      alert("Selecciona ambas fechas");
      return;
    }

    // Validación: la fecha inicio no puede ser mayor a la final
    if (new Date(this.fechaInicioGeneral) > new Date(this.fechaFinGeneral)) {
      alert("La fecha inicio no puede ser mayor");
      return;
    }

    // Se ajustan las fechas para cubrir todo el día
    const fechaInicio = this.fechaInicioGeneral + " 00:00:00";
    const fechaFin = this.fechaFinGeneral + " 23:59:59";

    // Llamada al servicio para obtener el reporte general
    this.service.reporteGeneral({
      fechaInicio,
      fechaFin
    }).subscribe(res => {
      console.log("RESPUESTA:", res);

      // Se guardan los datos del reporte
      this.reporteGeneral = res;
      this.cd.detectChanges();
    });
  }

  generarPorInsumo() {

    // Validación: insumo y fechas correctas
    if (!this.puedeGenerarInsumo()) {
      alert("Selecciona insumo y fechas válidas");
      return;
    }

    // Limpia resultados anteriores
    this.reporteInsumo = [];

    // Ajuste de fechas
    const fechaInicio = this.fechaInicioInsumo + " 00:00:00";
    const fechaFin = this.fechaFinInsumo + " 23:59:59";

    // Llamada al servicio para reporte por insumo
    this.service.reportePorInsumo({
      idInsumo: this.idInsumo,
      fechaInicio,
      fechaFin
    }).subscribe(res => {

      console.log("RESPUESTA INSUMO:", res);

      // Si no hay resultados
      if (!res || res.length === 0) {
        alert("Este insumo no tiene movimientos en ese rango");
        this.reporteInsumo = [];
        return;
      }

      // Guarda resultados
      this.reporteInsumo = [...res];
      this.cd.detectChanges();
    });
  }

  validarInsumoSeleccionado() {

    if (this.idInsumo === 0) return;

    const fechaInicio = this.fechaInicioInsumo + " 00:00:00";
    const fechaFin = this.fechaFinInsumo + " 23:59:59";

    if (!this.fechaInicioInsumo || !this.fechaFinInsumo) return;

    this.service.reportePorInsumo({
      idInsumo: this.idInsumo,
      fechaInicio,
      fechaFin
    }).subscribe(res => {

      if (!res || res.length === 0) {
        alert("Este insumo no tiene movimientos en ese rango");
      }

    });
  }


  exportarPDFGeneral() {
    const doc = new jsPDF();

    const logo = new Image();
    logo.src = 'imgs/logo.png';

    logo.onload = () => {

      const logoX = 10;
      const logoY = 10;

      const anchoLogo = 50;
      const altoLogo = (logo.height * anchoLogo) / logo.width;

      doc.addImage(logo, 'PNG', logoX, logoY, anchoLogo, altoLogo);

      const tituloX = logoX + anchoLogo + 10;

      doc.setFontSize(16);
      doc.text('Reporte General de Movimientos', tituloX, 20);

      doc.setFontSize(10);
      doc.text(
        `Periodo: ${this.fechaInicioGeneral} al ${this.fechaFinGeneral}`,
        tituloX,
        28
      );

      autoTable(doc, {
        startY: logoY + altoLogo + 10,
        head: [['Folio', 'Cliente', 'Insumo', 'Cantidad', 'Fecha']],
        body: this.reporteGeneral.map(r => [
          r.folio,
          r.cliente,
          r.nombreInsumo,
          r.cantidad,
          new Date(r.fecha).toLocaleString()
        ]),
        styles: {
          fontSize: 9
        },
        headStyles: {
          fillColor: [40, 40, 40]
        }
      });

      const pageHeight = doc.internal.pageSize.height;
      doc.setFontSize(8);
      doc.text(
        'Generado automáticamente por el sistema',
        10,
        pageHeight - 10
      );

      doc.save('reporte-general.pdf');
    };
  }

  exportarPDFInsumo() {
    const doc = new jsPDF();

    const logo = new Image();
    logo.src = 'imgs/logo.png';

    logo.onload = () => {

      const logoX = 10;
      const logoY = 10;

      const anchoLogo = 50;
      const altoLogo = (logo.height * anchoLogo) / logo.width;

      doc.addImage(logo, 'PNG', logoX, logoY, anchoLogo, altoLogo);

      const tituloX = logoX + anchoLogo + 10;

      doc.setFontSize(16);
      doc.text('Reporte por Insumo', tituloX, 20);

      doc.setFontSize(10);
      doc.text(
        `Periodo: ${this.fechaInicioInsumo} al ${this.fechaFinInsumo}`,
        tituloX,
        28
      );

      autoTable(doc, {
        startY: logoY + altoLogo + 10,
        head: [['Insumo', 'Folio', 'Cliente', 'Cantidad', 'Fecha']],
        body: this.reporteInsumo.map(r => [
          r.nombreInsumo,
          r.folio,
          r.cliente,
          r.cantidad,
          new Date(r.fecha).toLocaleString()
        ]),
        styles: {
          fontSize: 9
        },
        headStyles: {
          fillColor: [40, 40, 40]
        }
      });

      const pageHeight = doc.internal.pageSize.height;
      doc.setFontSize(8);
      doc.text(
        'Generado automáticamente por el sistema',
        10,
        pageHeight - 10
      );

      doc.save('reporte-insumo.pdf');
    };
  }

  exportarExcelGeneral() {
    const worksheet = XLSX.utils.json_to_sheet(this.reporteGeneral);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'ReporteGeneral');

    XLSX.writeFile(workbook, 'reporte-general.xlsx');
  }

  exportarExcelInsumo() {
    const worksheet = XLSX.utils.json_to_sheet(this.reporteInsumo);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'ReporteInsumo');

    XLSX.writeFile(workbook, 'reporte-insumo.xlsx');
  }

  fechasValidas(): boolean {
    return !!this.fechaInicio && !!this.fechaFin && this.fechaInicio <= this.fechaFin;
  }

  puedeGenerarGeneral(): boolean {
    return this.fechasValidasGeneral();
  }

  puedeGenerarInsumo(): boolean {
    return this.fechasValidasInsumo() && this.idInsumo !== 0;
  }

  fechasValidasGeneral(): boolean {
    if (!this.fechaInicioGeneral || !this.fechaFinGeneral) return false;

    return new Date(this.fechaInicioGeneral) <= new Date(this.fechaFinGeneral);
  }

  fechasValidasInsumo(): boolean {
    if (!this.fechaInicioInsumo || !this.fechaFinInsumo) return false;

    return new Date(this.fechaInicioInsumo) <= new Date(this.fechaFinInsumo);
  }


}