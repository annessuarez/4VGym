import { Injectable } from '@angular/core';
import { ActivityType } from '../models/ActivityTypeModel';
import { Activity } from '../models/ActivityModel';
import { MonitorService } from './monitor-service';
import { Observable, ReplaySubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {
    updateSubject: ReplaySubject<any> = new ReplaySubject();
    changesOnActividades: Observable<any> = this.updateSubject.asObservable();

    tiposActividad: ActivityType[] = [
        new ActivityType('Spinning', 1, 1),
        new ActivityType('BodyPump', 2, 2),
        new ActivityType('Pilates', 2, 3),
    ];
  
    actividades: Activity[] = [];
    
    constructor(private monitorService: MonitorService) {
        let hoy = this.obtenerFechaTexto(new Date());
        let monitores = this.monitorService.listaMonitores();

        if (monitores.length >= 2) {
            this.actividades = [
            new Activity(this.tiposActividad[0], [monitores[0]], hoy + 'T10:00:00', hoy + 'T11:30:00',1),
            new Activity(this.tiposActividad[1], [monitores[0], monitores[1]], hoy + 'T17:30:00', hoy + 'T19:00:00',2),
            ];
        }
    }

    notifyUpdateActividades(data:any){
        this.updateSubject.next(data);
    }

    obtenerFechaTexto(fecha: Date): string {
        let anyo = fecha.getFullYear();
        let mesNumero = fecha.getMonth() + 1;
        let diaNumero = fecha.getDate();

        let mes = '' + mesNumero;
        if (mesNumero < 10) {
            mes = '0' + mesNumero;
        }

        let dia = '' + diaNumero;
        if (diaNumero < 10) {
            dia = '0' + diaNumero;
        }

        return anyo + '-' + mes + '-' + dia;
    }

    listaTiposActividad(): ActivityType[] {
        return this.tiposActividad;
    }

    listaActividadesPorFecha(fechaTexto: string): Activity[] {
        let resultado: Activity[] = [];
        for (let actividad of this.actividades) {
            if (actividad.date_start.startsWith(fechaTexto)) {
                resultado.push(actividad);
            }
        }
        return resultado;
    }

    agregarActividad(actividad: Activity) {
        let nuevoId = 1;
        for (let a of this.actividades) {
            if (a.id >= nuevoId) {
                nuevoId = a.id + 1;
            }
        }
        actividad.id = nuevoId;
        this.actividades.push(actividad);
        this.notifyUpdateActividades(null);
    }

    editarActividad(actividadEditada: Activity) {
        for (let i = 0; i < this.actividades.length; i++) {
            if (this.actividades[i].id == actividadEditada.id) {
                this.actividades[i] = actividadEditada;
            }
        }
        this.notifyUpdateActividades(null);
    }

    borrarActividad(id: number) {
        for (let i = 0; i < this.actividades.length; i++) {
            if (this.actividades[i].id == id) {
                this.actividades.splice(i, 1);
                break;
            }
        }
        this.notifyUpdateActividades(null);
    }

    monitorTieneActividades(monitorId: number): boolean {
        for (let actividad of this.actividades) {
            for (let monitor of actividad.monitors) {
                if (monitor.id == monitorId) {
                    return true;
                }
            }
        }
        return false;
    }
}
