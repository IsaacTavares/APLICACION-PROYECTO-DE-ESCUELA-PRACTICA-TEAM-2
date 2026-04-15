import { Component, inject, PLATFORM_ID, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {

  collapsed = false;
  usuario: any;
  rol: string = '';

  private platformId = inject(PLATFORM_ID);

  constructor(private router: Router) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
      this.rol = this.usuario?.rolUsuario;
    }
  }

  toggle() {
    this.collapsed = !this.collapsed;
  }

  logout() {

    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem("token");
    }

    this.router.navigate(['/login']);

  }

  irA(ruta: string) {
    this.router.navigate([ruta]);
  }

  esAdmin(): boolean {
    return this.rol === 'Acceso completo';
  }

  esBajas(): boolean {
    return this.rol === 'Bajas y lectura';
  }

  esLectura(): boolean {
    return this.rol === 'Solo lectura';
  }

  puedeVerReportes(): boolean {
    return this.esAdmin() || this.esBajas();
  }

  puedeVerGraficas(): boolean {
    return this.esAdmin() || this.esBajas() || this.esLectura();
  }

  puedeVerMovimientos(): boolean {
    return this.esAdmin() || this.esBajas() || this.esLectura();
  }

  puedeVerInsumos(): boolean {
    return this.esAdmin() || this.esBajas() || this.esLectura();
  }

}