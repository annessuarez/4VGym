import { Component, input, output } from '@angular/core';
import { Activity } from '../../models/ActivityModel';

@Component({
  imports: [],
  selector: 'app-actividad-card',
  styleUrl: './actividad-card.css',
  templateUrl: './actividad-card.html',
})
export class ActividadCard {
  horaInicio = input.required<string>();
  horaFin = input.required<string>();
  actividad = input<Activity | null>(null);

  agregarClick = output<void>();
  editarClick = output<Activity>();
  borrarClick = output<Activity>();

  obtenerIconoActividad(): string{
    let actividad = this.actividad();
    if (actividad != null){
      if (actividad.activity_type.name.toLowerCase() == 'spinning'){
        return 'img/icono-spinning.svg';
      }
    }
    return 'img/icono-pilates.svg'
  }

  onClickAgregar(){
    this.agregarClick.emit();
  }

  onClickEditar(){
    let actividad = this.actividad();
    if (actividad != null){
      this.editarClick.emit(actividad);
    }
  }

  onClickBorrar(){
    let actividad = this.actividad();
    if (actividad != null){
      this.borrarClick.emit(actividad);
    }
  }
}
