import { Component, signal } from '@angular/core';
import { Activity } from '../../models/ActivityModel';
import { ActivityService } from '../../services/activity-service';
import { ActividadCard } from '../actividad-card/actividad-card';
import { ActividadModal } from '../actividad-modal/actividad-modal';
import { Calendario } from '../calendario/calendario';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-actividades',
  imports: [Calendario, ActividadCard, ActividadModal],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css',
})
export class Actividades {
  private subscriptionUpdate: Subscription | null = null;

  nombresMeses: string[] = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];

  bloquesFijos = [
    { inicio: '10:00', fin: '11:30' },
    { inicio: '13:30', fin: '15:00' },
    { inicio: '17:30', fin: '19:00' },
  ];

  fechaActual = signal<Date>(new Date());
  actividadesDelDia = signal<Activity[]>([]);

  mostrarModal = signal(false);
  actividadSeleccionada = signal<Activity | null>(null);
  horaInicioModal = signal('');
  horaFinModal = signal('');

  constructor(private activityService: ActivityService) {
  }

  ngOnInit() {
    this.cargarActividades();
    this.subscriptionUpdate = this.activityService.changesOnActividades.subscribe(() =>{
      this.cargarActividades();
    });
  }

  ngOnDestroy() {
    if (this.subscriptionUpdate != null) {
      this.subscriptionUpdate.unsubscribe();
    }
  }

  obtenerFechaTexto(): string {
    return this.activityService.obtenerFechaTexto(this.fechaActual());
  }

  obtenerTituloFecha(): string {
    let fecha = this.fechaActual();
    let dia = fecha.getDate();
    let mes = this.nombresMeses[fecha.getMonth()];
    let anyo = fecha.getFullYear();
    return dia + ' ' + mes + ' ' + anyo;
  }

  cargarActividades() {
    this.activityService.listaActividadesPorFecha(this.fechaActual()).subscribe({
      next: (lista) => {
        this.actividadesDelDia.set(lista);
      },
      error: (err) => {
        console.error('Error al cargar actividades:', err);
      },
    });
  }

  obtenerActividadDeBloque(horaInicio: string): Activity | null {
    for (let actividad of this.actividadesDelDia()) {
      if (actividad.date_start.includes('T' + horaInicio)) {
        return actividad;
      }
    }
    return null;
  }

  diaAnterior() {
    let nuevaFecha = new Date(this.fechaActual());
    nuevaFecha.setDate(nuevaFecha.getDate() - 1);
    this.fechaActual.set(nuevaFecha);
    this.cargarActividades();
  }

  diaSiguiente() {
    let nuevaFecha = new Date(this.fechaActual());
    nuevaFecha.setDate(nuevaFecha.getDate() + 1);
    this.fechaActual.set(nuevaFecha);
    this.cargarActividades();
  }

  cambiarFecha(nuevaFecha: Date) {
    this.fechaActual.set(new Date(nuevaFecha));
    this.cargarActividades();
  }

  abrirModalNueva(horaInicio: string, horaFin: string) {
    this.actividadSeleccionada.set(null);
    this.horaInicioModal.set(horaInicio);
    this.horaFinModal.set(horaFin);
    this.mostrarModal.set(true);
  }

  abrirModalEditar(actividad: Activity, horaInicio: string, horaFin: string) {
    this.actividadSeleccionada.set(actividad);
    this.horaInicioModal.set(horaInicio);
    this.horaFinModal.set(horaFin);
    this.mostrarModal.set(true);
  }

  guardarActividad(actividad: Activity) {
    const peticion =
      actividad.id == 0
        ? this.activityService.agregarActividad(actividad)
        : this.activityService.editarActividad(actividad);

    peticion.subscribe({
      next: () => {
        this.cerrarModal();
      },
      error: (err) => {
        const mensaje = err?.error?.description || 'Error al guardar la actividad.';
        alert(mensaje);
      },
    });
  }

  borrarActividad(actividad: Activity) {
    this.activityService.borrarActividad(actividad.id).subscribe({
      error: (err) => {
        const mensaje = err?.error?.description || 'Error al borrar la actividad.';
        alert(mensaje);
      },
    });
  }

  cerrarModal() {
    this.mostrarModal.set(false);
    this.actividadSeleccionada.set(null);
  }
}