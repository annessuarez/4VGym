import { Component, signal } from '@angular/core';
import { MonitorCard } from '../monitor-card/monitor-card';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Monitor } from '../../models/MonitorModel';
import { MonitorService } from '../../services/monitor-service';

@Component({
  imports: [MonitorCard, ReactiveFormsModule],
  selector: 'app-monitores',
  styleUrl: './monitores.css',
  templateUrl: './monitores.html',
})
export class Monitores {
  monitores: Monitor[] = [];
  monitoresFiltrados = signal<Monitor[]>([]);
  indiceMonitor = signal(0);
  buscador = new FormControl('');

  constructor(private monitorService: MonitorService){}

  ngOnInit(){
    this.cargarMonitores();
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
    this.monitorService.borrarMonitor(monitorSeleccionado.id);
    this.cargarMonitores();
  }

  abrirNuevoMonitor(){
    console.log('Abrir nuevo monitor');
  }

  abrirEditarMonitor(monitor: Monitor){
    console.log('Abrir editar monitor: ', monitor);
  }
}
