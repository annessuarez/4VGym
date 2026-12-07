import { Component, signal } from '@angular/core';
import { MonitorCard } from '../monitor-card/monitor-card';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Monitor } from '../../models/MonitorModel';
import { MonitorService } from '../../services/monitor-service';
import { MonitorModal } from '../monitor-modal/monitor-modal';
import { ActivityService } from '../../services/activity-service';
import { Subscription } from 'rxjs';

@Component({
  imports: [MonitorCard, ReactiveFormsModule, MonitorModal],
  selector: 'app-monitores',
  styleUrl: './monitores.css',
  templateUrl: './monitores.html',
})
export class Monitores {
  monitores: Monitor[] = [];
  monitoresFiltrados = signal<Monitor[]>([]);
  indiceMonitor = signal(0);
  buscador = new FormControl('');
  mostrarModal = signal(false);
  monitorSeleccionado = signal<Monitor | null>(null);

  private subscriptionUpdate: Subscription | null = null;

  constructor(private monitorService: MonitorService, private activityService: ActivityService){}

  ngOnInit(){
    this.cargarMonitores();
    this.subscriptionUpdate = this.monitorService.changesOnMonitores.subscribe(() =>{
      this.cargarMonitores();
    });
  }

  ngOnDestroy(){
    if (this.subscriptionUpdate != null){
      this.subscriptionUpdate.unsubscribe();
    }
  }

  cargarMonitores(){
    this.monitores = this.monitorService.listaMonitores();
    this.filtrarMonitores();
  }

  filtrarMonitores(){
    let texto = '';

    if(this.buscador.value != null){
      texto = this.buscador.value.toLowerCase().trim();
    }

    let resultado: Monitor[] = [];

    for (let monitor of this.monitores){
      if (monitor.name.toLowerCase().includes(texto)){
        resultado.push(monitor);
      }
    }

    this.monitoresFiltrados.set(resultado);
    this.indiceMonitor.set(0);
  }

  mostrarMonitores(): Monitor[]{
    let inicio = this.indiceMonitor();
    return this.monitoresFiltrados().slice(inicio, inicio + 3); //slice a la lista, no al método
  }

  monitorPrevio(){
    if (this.indiceMonitor() > 0){
      this.indiceMonitor.set(this.indiceMonitor() -1);
    }
  }

  monitorSiguiente(){
    if (this.indiceMonitor() + 3 < this.monitoresFiltrados().length){
      this.indiceMonitor.set(this.indiceMonitor() +1);
    }
  }

  borrarMonitor(monitorSeleccionado : Monitor){
    if (this.activityService.monitorTieneActividades(monitorSeleccionado.id)) {
      alert('No se puede borrar este monitor porque tiene actividades asignadas.');
      return;
    }
    this.monitorService.borrarMonitor(monitorSeleccionado.id);
  }

  abrirNuevoMonitor(){
    this.monitorSeleccionado.set(null);
    this.mostrarModal.set(true);
  }

  abrirEditarMonitor(monitor: Monitor){
    this.monitorSeleccionado.set(monitor);
    this.mostrarModal.set(true);
  }

  guardarMonitor(monitor: Monitor) {
    if (monitor.id == 0) {
      this.monitorService.agregarMonitor(monitor);
    } else {
      this.monitorService.editarMonitor(monitor);
    }
    this.cerrarModal();
  }

  cerrarModal() {
    this.mostrarModal.set(false);
    this.monitorSeleccionado.set(null);
  }
}
