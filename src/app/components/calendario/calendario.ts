import { Component, input, output, signal } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-calendario',
  imports: [MatDatepickerModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css',
})
export class Calendario {
  fechaActual = input.required<Date>();
  aplicarFecha = output<Date>();

  fechaSeleccionada = signal<Date>(new Date());

  ngOnInit() {
    this.fechaSeleccionada.set(new Date(this.fechaActual()));
  }

  ngOnChanges() {
    this.fechaSeleccionada.set(new Date(this.fechaActual()));
  }

  seleccionarFecha(fecha: Date | null) {
    if (fecha != null) {
      this.fechaSeleccionada.set(fecha);
    }
  }

  onClickCancelar() {
    this.fechaSeleccionada.set(new Date(this.fechaActual()));
  }

  onClickAplicar() {
    this.aplicarFecha.emit(this.fechaSeleccionada());
  }
}