import { CanActivateFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const roleGuard: CanActivateFn = (route) => {

    const router = inject(Router);
    const platformId = inject(PLATFORM_ID);

    if (!isPlatformBrowser(platformId)) return false;

    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

    const rol = usuario?.rolUsuario;

    const rolesPermitidos = route.data?.['roles'];

    if (!rolesPermitidos) return true;

    if (rolesPermitidos.includes(rol)) {
        return true;
    }

    // ❌ acceso denegado
    router.navigate(['/dashboard']);
    return false;
};