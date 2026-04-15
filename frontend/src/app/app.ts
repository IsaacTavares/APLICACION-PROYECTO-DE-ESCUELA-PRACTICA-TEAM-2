import { Component, signal, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SessionService } from './core/services/session.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('frontend');

  private platformId = inject(PLATFORM_ID);

  constructor(private session: SessionService){

    if(isPlatformBrowser(this.platformId)){

      const token = localStorage.getItem("token");

      if(token){
        this.session.iniciarMonitor();
      }

    }

  }

}
