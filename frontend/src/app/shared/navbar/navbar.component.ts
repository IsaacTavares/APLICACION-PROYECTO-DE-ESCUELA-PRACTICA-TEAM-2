import { Component, inject, PLATFORM_ID, ChangeDetectorRef, ElementRef, HostListener } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { BusquedaService } from '../../core/services/busqueda.service';
import { Router } from '@angular/router';
import { InsumosService } from '../../core/services/insumos.service';
import { io } from 'socket.io-client';
import { FirebaseService } from '../../core/services/firebase.service';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})

export class NavbarComponent {

  nombre = "";
  rol = "";
  socket: any;
  busquedaActiva: boolean = true;

  notificaciones: any[] = [];
  mostrarNotificaciones = false;
  termino: string = '';

  placeholder: string = 'Buscar...';

  imagenPerfil: string = '/imgs/default.jpg';


  constructor(
    private busquedaService: BusquedaService,
    private insumosService: InsumosService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private eRef: ElementRef,
    private firebaseService: FirebaseService,
  ) {

  }

  ngOnInit() {
    this.cargarUsuario();

    this.socket = io('http://localhost:3000');

    this.socket.on('lowStock', (data: any[]) => {
      this.notificaciones = data;
      this.cdr.detectChanges();
    });

    this.cargarNotificaciones();

    this.busquedaService.placeholder$.subscribe(texto => {
      this.placeholder = texto;
    });
    this.busquedaService.termino$.subscribe(valor => {
      this.termino = valor;
    });

    this.firebaseService.solicitarPermiso();

    this.busquedaService.activa$.subscribe(valor => {
      this.busquedaActiva = valor;
    });


  }


  cargarNotificaciones() {
    this.insumosService.getLowStock().subscribe({
      next: (data) => {
        this.notificaciones = data || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Error:", err);
        this.notificaciones = [];

      }
    });
  }

  toggleNotificaciones() {
    this.mostrarNotificaciones = !this.mostrarNotificaciones;
  }

  irABajoStock() {
    this.router.navigate(['/bajo-stock']);
    this.mostrarNotificaciones = false;
  }

  buscar(event: any) {
    const valor = event.target.value;
    this.busquedaService.setTermino(valor); 
  }

  cargarUsuario() {
    const userStr = localStorage.getItem('usuario');

    console.log("usuario en localStorage:", userStr);

    if (!userStr || userStr === 'undefined') {
      console.log("No hay usuario guardado");
      return;
    }

    try {
      const user = JSON.parse(userStr);

      console.log("usuario parseado:", user);

      this.nombre = user.nombreUsuario || '';
      this.rol = user.rolUsuario || '';

      console.log("nombre:", this.nombre);
      console.log("rol:", this.rol);

      if (this.rol === 'Acceso completo') {
        this.imagenPerfil = '/imgs/checoperfil.jpg';
      }
      else if (this.rol === 'Bajas y lectura') {
        this.imagenPerfil = '/imgs/leclercPerfil.png';
      }
      else if (this.rol === 'Solo lectura') {
        this.imagenPerfil = '/imgs/carlosPerfil.png';
      }
      else {
        this.imagenPerfil = '/imgs/default.jpg';
      }

    } catch (error) {
      console.error("Error parseando usuario:", error);
    }
  }

  @HostListener('document:click', ['$event'])
  clickFuera(event: MouseEvent) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.mostrarNotificaciones = false;
    }
  }

}
