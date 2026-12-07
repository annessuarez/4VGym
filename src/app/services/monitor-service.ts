import { Injectable } from '@angular/core';
import { Monitor } from '../models/MonitorModel';
import { Observable, ReplaySubject } from 'rxjs';


@Injectable({
    providedIn: 'root'
})

export class MonitorService {
    updateSubject: ReplaySubject<any> = new ReplaySubject();
    changesOnMonitores: Observable<any> = this.updateSubject.asObservable();

    monitores: Monitor[] = [
        new Monitor(1, 'Anne Suarez', 'anne@gmail.com', '643231413', ''),
        new Monitor(2, 'Cla Al-Gareeb', 'cla@gmail.com', '643231413', ''),
        new Monitor(3, 'Markel Salvador', 'markel@gmail.com', '643231413', ''),
    ];

    notifyUpdateMonitores(data:any){
        this.updateSubject.next(data);
    }

    listaMonitores(): Monitor[]{
        return this.monitores;
    }

    agregarMonitor(monitor: Monitor){
        let nuevoId = 1;
        for (let m of this.monitores) {
            if (m.id >= nuevoId) {
                nuevoId = m.id + 1;
            }
        }
        monitor.id = nuevoId;
        this.monitores.push(monitor);
        this.notifyUpdateMonitores(null);
    } 

    editarMonitor(monitorEditado: Monitor){
        for (let i = 0; i < this.monitores.length; i++){
            if (this.monitores[i].id == monitorEditado.id){
                this.monitores[i] = monitorEditado;
            }
        }
        this.notifyUpdateMonitores(null);
    }

    borrarMonitor(id: number){
        for (let i = 0; i < this.monitores.length; i++){
            if (this.monitores[i].id == id){
                this.monitores.splice(i, 1); //ANNE: borra 1 elemento en la posicion i 
                break;
            }
        }
        this.notifyUpdateMonitores(null);
    }
}
