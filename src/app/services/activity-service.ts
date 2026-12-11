import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ActivityType } from '../models/ActivityTypeModel';
import { Activity } from '../models/ActivityModel';
import { ActivityNew } from '../models/ActivityNewModel';
import { Observable, ReplaySubject, tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {
    private apiUrl = 'http://localhost:3000';

    updateSubject: ReplaySubject<any> = new ReplaySubject();
    changesOnActividades: Observable<any> = this.updateSubject.asObservable();

    constructor(private http: HttpClient) {}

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

    obtenerFechaParametro(fecha: Date): string {
        let anyo = fecha.getFullYear();
        let mesNumero = fecha.getMonth() + 1;
        let diaNumero = fecha.getDate();

        let mes = mesNumero < 10 ? '0' + mesNumero : '' + mesNumero;
        let dia = diaNumero < 10 ? '0' + diaNumero : '' + diaNumero;

        return dia + '-' + mes + '-' + anyo;
    }

    listaTiposActividad(): Observable<ActivityType[]> {
        return this.http.get<ActivityType[]>(`${this.apiUrl}/activity-types`);
    }

    listaActividadesPorFecha(fecha: Date): Observable<Activity[]> {
        const params = new HttpParams().set('date', this.obtenerFechaParametro(fecha));

        return this.http.get<Activity[]>(`${this.apiUrl}/activities`, { params });
    }

    agregarActividad(actividad: Activity): Observable<Activity> {
        const nuevaActividad = new ActivityNew(actividad.activity_type.id, actividad.monitors.map((m) => m.id), actividad.date_start,
        actividad.date_end,0);

        return this.http.post<Activity>(`${this.apiUrl}/activities`, nuevaActividad).pipe(tap(() => this.notifyUpdateActividades(null)));
    }

    editarActividad(actividadEditada: Activity) {
        const actividadActualizada = new ActivityNew(actividadEditada.activity_type.id, actividadEditada.monitors.map((m) => m.id),
        actividadEditada.date_start,actividadEditada.date_end,actividadEditada.id);

        return this.http.put<Activity>(`${this.apiUrl}/activities/${actividadEditada.id}`, actividadActualizada).pipe(tap(() => this.notifyUpdateActividades(null)));
    }

    borrarActividad(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/activities/${id}`).pipe(tap(() => this.notifyUpdateActividades(null)));
    }
}
