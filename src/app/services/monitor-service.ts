import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Monitor } from '../models/MonitorModel';
import { Observable, ReplaySubject, tap} from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class MonitorService {
    private apiUrl = 'http://localhost:3000/monitors';

    updateSubject: ReplaySubject<any> = new ReplaySubject();
    changesOnMonitores: Observable<any> = this.updateSubject.asObservable();

    constructor(private http: HttpClient){
    }

    notifyUpdateMonitores(data:any){
        this.updateSubject.next(data);
    }

    listaMonitores(): Observable<Monitor[]>{
        return this.http.get<Monitor[]>(this.apiUrl);
    }

    agregarMonitor(monitor: Monitor): Observable<Monitor>{
        return this.http.post<Monitor>(this.apiUrl, monitor).pipe(tap(() => this.notifyUpdateMonitores(null)));
    } 

    editarMonitor(monitorEditado: Monitor): Observable<Monitor>{
        return this.http.put<Monitor>(`${this.apiUrl}/${monitorEditado.id}`, monitorEditado).pipe(tap(() => this.notifyUpdateMonitores(null)));
    }

    borrarMonitor(id: number): Observable<any>{
        return this.http.delete(`${this.apiUrl}/${id}`).pipe(tap(() => this.notifyUpdateMonitores(null)));
    }
}
