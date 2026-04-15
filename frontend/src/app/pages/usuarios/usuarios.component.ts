import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService } from '../../core/services/usuarios.service';
import { RolesService } from '../../core/services/roles.service';
import { Usuario } from '../../core/models/usuario.model';

import { BusquedaService } from '../../core/services/busqueda.service';

import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {

  usuarios: Usuario[] = [];
  roles: any[] = [];

  terminoBusqueda: string = '';

  mostrarModal = false;
  modoEdicion = false;

  nuevoUsuario: Usuario = this.resetUsuario();

  mostrarToast = false;
  toastMensaje = '';
  toastTipo: 'success' | 'error' = 'success';

  constructor(
    private usuariosService: UsuariosService,
    private rolesService: RolesService,
    private cd: ChangeDetectorRef,
    private router: Router,
    private busquedaService: BusquedaService
  ) { }

  ngOnInit() {
    this.busquedaService.setTermino('');
    this.busquedaService.setBusquedaActiva(true);
    this.cargarUsuarios();
    this.cargarRoles();

    this.busquedaService.setPlaceholder('Buscar nombre de usuario ');

    this.busquedaService.termino$.subscribe(valor => {
      this.terminoBusqueda = valor.toLowerCase();
    });
  }

  getUsuariosFiltrados() {
    if (!this.terminoBusqueda) return this.usuarios;

    const texto = this.terminoBusqueda.toLowerCase().trim();

    return this.usuarios.filter(u => {

      const nombre = (u.nombreUsuario || '').toLowerCase();
      const apPaterno = (u.apellidoPaterno || '').toLowerCase();
      const apMaterno = (u.apellidoMaterno || '').toLowerCase();

      const nombreCompleto = `${nombre} ${apPaterno} ${apMaterno}`;

      return (
        nombreCompleto.includes(texto) ||
        nombre.includes(texto) ||
        apPaterno.includes(texto) ||
        apMaterno.includes(texto)
      );
    });
  }

  cargarUsuarios() {
    this.usuariosService.getUsuarios().subscribe(data => {
      this.usuarios = data;
      this.cd.detectChanges();
    });
  }

  cargarRoles() {
    this.rolesService.getRoles().subscribe(data => {

      const unique = data.filter((rol, index, self) =>
        index === self.findIndex(r => r.idRol === rol.idRol)
      );

      this.roles = unique;
      this.cd.detectChanges();
    });
  }

  abrirModal() {
    this.modoEdicion = false;
    this.nuevoUsuario = this.resetUsuario();

    const hoy = new Date().toISOString().split('T')[0];
    this.nuevoUsuario.fechaNacimiento = hoy;
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  mostrarAlerta(mensaje: string, tipo: 'success' | 'error' = 'success') {
    this.toastMensaje = mensaje;
    this.toastTipo = tipo;
    this.mostrarToast = true;

    setTimeout(() => {
      this.mostrarToast = false;
      this.cerrarModal();
    }, 2000);
  }

  guardarUsuario() {

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;


    if (!this.nuevoUsuario.nombreUsuario ||
      !this.nuevoUsuario.apellidoPaterno ||
      !this.nuevoUsuario.apellidoMaterno ||
      !this.nuevoUsuario.fechaNacimiento ||
      !this.nuevoUsuario.telefono ||
      !this.nuevoUsuario.correoUsuario ||
      !this.nuevoUsuario.idRol) {

      alert("Todos los campos son obligatorios");
      return;
    }

    if (!/^[0-9]{10}$/.test(this.nuevoUsuario.telefono)) {
      alert("Teléfono inválido (10 dígitos)");
      return;
    }

    // correo válido
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.nuevoUsuario.correoUsuario)) {
      alert("Correo inválido");
      return;
    }

    // contraseña solo en ALTA
    if (!this.modoEdicion && !this.nuevoUsuario.passwordUsuario) {
      alert("La contraseña es obligatoria");
      return;
    }

    if (!soloLetras.test(this.nuevoUsuario.nombreUsuario) ||
      !soloLetras.test(this.nuevoUsuario.apellidoPaterno) ||
      !soloLetras.test(this.nuevoUsuario.apellidoMaterno)) {
      alert("Nombre y apellidos solo deben contener letras");
      return;
    }

    if (this.nuevoUsuario.passwordUsuario &&
      this.nuevoUsuario.passwordUsuario.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }




    if (this.modoEdicion) {
      this.usuariosService.updateUsuario(this.nuevoUsuario.idUsuario!, this.nuevoUsuario)
        .subscribe({
          next: () => {
            alert('Usuario actualizado correctamente');
            this.cargarUsuarios();
            this.cerrarModal();
          },
          error: () => {
            alert('Error al actualizar usuario');
          }
        });
    } else {
      this.usuariosService.createUsuario(this.nuevoUsuario)
        .subscribe({
          next: () => {
            alert('Usuario creado correctamente');
            this.cargarUsuarios();
            this.cerrarModal();
          },
          error: () => {
            alert('Error al crear usuario');
          }
        });
    }
  }


  editar(usuario: Usuario) {
    this.modoEdicion = true;
    this.nuevoUsuario = { ...usuario, passwordUsuario: '' };

    const fecha = new Date(usuario.fechaNacimiento).toISOString().split('T')[0];
    this.nuevoUsuario.fechaNacimiento = fecha;
    this.mostrarModal = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar usuario?')) {
      this.usuariosService.deleteUsuario(id).subscribe({
        next: (res: any) => {
          alert(res.message || 'Usuario eliminado correctamente');
          this.cargarUsuarios();
        },
        error: (err) => {
          alert(err.error.message || 'No se pudo eliminar el usuario');
        }
      });
    }
  }

  resetUsuario(): Usuario {
    return {
      nombreUsuario: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      fechaNacimiento: '',
      telefono: '',
      correoUsuario: '',
      passwordUsuario: '',
      idRol: null as any
    };
  }

  getNombreCompleto(u: Usuario) {
    return `${u.nombreUsuario} ${u.apellidoPaterno} ${u.apellidoMaterno}`;
  }

  getNombreRol(idRol: number) {
    const rol = this.roles.find(r => r.idRol === idRol);
    return rol ? rol.nombreRol : '';
  }
}