import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private timeout:any;
  private platformId = inject(PLATFORM_ID);

  constructor(private router:Router){}

  iniciarMonitor(){

    if (!isPlatformBrowser(this.platformId)) return;

    this.resetTimer();

    window.onmousemove = () => this.resetTimer();
    window.onkeydown = () => this.resetTimer();
    window.onclick = () => this.resetTimer();

  }

  resetTimer(){

    clearTimeout(this.timeout);

    this.timeout = setTimeout(()=>{

      localStorage.removeItem("token");

      alert("Sesión cerrada por inactividad");

      this.router.navigate(['/login']);

    }, 300000);

  }

}