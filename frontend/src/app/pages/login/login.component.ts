import { Component, OnInit, inject, PLATFORM_ID, Inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Router } from '@angular/router';
import { SessionService } from '../../core/services/session.service';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  // Variables para capturar los datos del formulario
  correoUsuario = '';
  passwordUsuario = '';

  // Mensaje de error en caso de fallo en login
  errorLogin: string = '';

  // Control para mostrar/ocultar contraseña
  mostrarPassword: boolean = false;

  private platformId = inject(PLATFORM_ID);

  constructor(
    private api: ApiService,
    private router: Router,
    private session: SessionService,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {

    // Verifica que esté en navegador antes de usar localStorage
    if (isPlatformBrowser(this.platformId)) {

      const token = localStorage.getItem("token");

      // Si ya hay sesión activa, redirige al dashboard
      if (token && this.router.url === '/login') {
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.router.navigate(['/dashboard']);
        });
      }

    }

  }

  // Cambia el estado para mostrar u ocultar la contraseña
  togglePassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }

  login() {
    // Validación básica de campos vacíos
    if (!this.correoUsuario || !this.passwordUsuario) {
      this.errorLogin = 'Todos los campos son obligatorios';
      return; 
    }

    const data = {
      correoUsuario: this.correoUsuario,
      passwordUsuario: this.passwordUsuario
    };

    // Llamada al servicio de login
    this.api.login(data).subscribe({
      next: (res: any) => {
        console.log("RESPUESTA LOGIN:", res);
        this.errorLogin = '';

        // Guardar token y datos del usuario en localStorage
        localStorage.setItem("token", res.token);
        localStorage.setItem("usuario", JSON.stringify(res.usuario));

        // Redirige al dashboard después de iniciar sesión
        this.router.navigate(['/dashboard']);
        this.cd.detectChanges();
        
      },
      error: () => {
        console.log(" ERROR LOGIN:", this.errorLogin);

        // Mensaje en caso de error de autenticación
        this.errorLogin = 'Correo o contraseña incorrectos';
        this.cd.detectChanges();
      }
    });

  }

}