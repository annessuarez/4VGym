import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  opcionActiva = signal('actividades');

  cambiarOpcion(opcion: string){
    this.opcionActiva.set(opcion);
  }
}
