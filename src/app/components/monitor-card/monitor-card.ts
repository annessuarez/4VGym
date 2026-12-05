import { Component, input, output } from '@angular/core';
import { Monitor } from '../../models/MonitorModel';

@Component({
  imports: [],
  selector: 'app-monitor-card',
  styleUrl: './monitor-card.css',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {
  monitor = input.required<Monitor>();

  editarClick = output<Monitor>();
  borrarClick = output<Monitor>();

  onClickEditar(){
    this.editarClick.emit(this.monitor());
  }

  onClickBorrar(){
    this.borrarClick.emit(this.monitor());
  }
}
