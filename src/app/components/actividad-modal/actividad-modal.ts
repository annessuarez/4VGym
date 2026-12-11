import { Component, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Activity } from '../../models/ActivityModel';
import { Monitor } from '../../models/MonitorModel';
import { ActivityType } from '../../models/ActivityTypeModel';
import { MonitorService } from '../../services/monitor-service';
import { ActivityService } from '../../services/activity-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-actividad-modal',
  styleUrl: './actividad-modal.css',
  templateUrl: './actividad-modal.html',
})
export class ActividadModal {
  actividadEditar = input<Activity | null>(null);
  fechaTexto = input.required<string>();
  horaInicio = input.required<string>();
  horaFin = input.required<string>();

  guardarClick = output<Activity>();
  cancelarClick = output<void>();

  tiposActividad= signal<ActivityType[]>([]);
  monitoresDisponibles = signal<Monitor[]>([]);

  tipoControl = new FormControl('', Validators.required);
  monitorControls = signal<FormControl[]>([]);

  constructor(
    private activityService: ActivityService,
    private monitorService: MonitorService
  ) {}

  ngOnInit() {
    let act = this.actividadEditar();
    if (act != null) {
      this.tipoControl = new FormControl('' + act.activity_type.id, Validators.required);

      let cantidad = act.activity_type['number-monitors'];
      let controles: FormControl[] = [];
      for (let i = 0; i < cantidad; i++) {
        let valorInicial = '';
        if (i < act.monitors.length) {
          valorInicial = '' + act.monitors[i].id;
        }
        controles.push(new FormControl(valorInicial, Validators.required));
      }
      this.monitorControls.set(controles);
    }

    this.activityService.listaTiposActividad().subscribe({
      next: (tipos) => {
        this.tiposActividad.set(tipos);
        if (act != null) {
          this.tipoControl.setValue('' + act.activity_type.id);
        }
      },
      error: (err) => {
        console.error('Error al cargar tipos de actividad:', err);
      },
    });

    this.monitorService.listaMonitores().subscribe({
      next: (monitores) => {
        this.monitoresDisponibles.set(monitores);
        if (act != null) {
          const controles = this.monitorControls();
          for (let i = 0; i < controles.length; i++) {
            if (i < act.monitors.length) {
              controles[i].setValue('' + act.monitors[i].id);
            }
          }
        }
      },
      error: (err) => {
        console.error('Error al cargar monitores:', err);
      },
    });
  }

  buscarTipoPorId(idTexto: string): ActivityType | null {
    for (let tipo of this.tiposActividad()) {
      if ('' + tipo.id == idTexto) {
        return tipo;
      }
    }
    return null;
  }

  buscarMonitorPorId(idTexto: string): Monitor | null {
    for (let monitor of this.monitoresDisponibles()) {
      if ('' + monitor.id == idTexto) {
        return monitor;
      }
    }
    return null;
  }

  alCambiarTipo() {
    let valor = this.tipoControl.value;
    if (valor == null || valor == '') {
      this.monitorControls.set([]);
      return;
    }

    let tipo = this.buscarTipoPorId(valor);
    if (tipo == null) {
      this.monitorControls.set([]);
      return;
    }

    let cantidad = tipo['number-monitors'];
    let controles: FormControl[] = [];
    for (let i = 0; i < cantidad; i++) {
      controles.push(new FormControl('', Validators.required));
    }
    this.monitorControls.set(controles);
  }

  hayMonitoresRepetidos(): boolean {
    let controles = this.monitorControls();
    for (let i = 0; i < controles.length; i++) {
      for (let j = i + 1; j < controles.length; j++) {
        let valorI = controles[i].value;
        let valorJ = controles[j].value;
        if (valorI != null && valorI != '' && valorI == valorJ) {
          return true;
        }
      }
    }
    return false;
  }

  formularioValido(): boolean {
    if (this.tipoControl.invalid) {
      return false;
    }

    let controles = this.monitorControls();
    if (controles.length == 0) {
      return false;
    }

    for (let control of controles) {
      if (control.invalid) {
        return false;
      }
    }

    if (this.hayMonitoresRepetidos()) {
      return false;
    }

    return true;
  }

  onClickAceptar() {
    if (this.formularioValido() == false) {
      return;
    }

    let tipo = this.buscarTipoPorId(this.tipoControl.value!);
    if (tipo == null) {
      return;
    }

    let monitoresElegidos: Monitor[] = [];
    for (let control of this.monitorControls()) {
      let monitor = this.buscarMonitorPorId(control.value!);
      if (monitor != null) {
        monitoresElegidos.push(monitor);
      }
    }

    let id = 0;
    let actActual = this.actividadEditar();
    if (actActual != null) {
      id = actActual.id;
    }

    let dateStart = this.fechaTexto() + 'T' + this.horaInicio() + ':00';
    let dateEnd = this.fechaTexto() + 'T' + this.horaFin() + ':00';

    let actividad = new Activity(tipo, monitoresElegidos, dateStart, dateEnd, id);
    this.guardarClick.emit(actividad);
  }

  onClickCancelar() {
    this.cancelarClick.emit();
  }
}