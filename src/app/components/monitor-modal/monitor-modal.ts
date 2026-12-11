import { Component, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Monitor } from '../../models/MonitorModel';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-monitor-modal',
  styleUrl: './monitor-modal.css',
  templateUrl: './monitor-modal.html',
})
export class MonitorModal {
  monitorEditar = input<Monitor | null> (null);
  
  guardarClick = output<Monitor>();
  cancelarClick = output<void>();

  mostrarFoto = signal(false);

  monitorForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.pattern('^[6789][0-9]{8}$')]),
    photo: new FormControl(''),
  });

  ngOnInit(){
    let monitor = this.monitorEditar();
    if (monitor != null){
      let foto = '';
      if (monitor.photo != null) {
        foto = monitor.photo;
      }

      this.monitorForm = new FormGroup({
        name: new FormControl(monitor.name, Validators.required),
        email: new FormControl(monitor.email, [Validators.required, Validators.email]),
        phone: new FormControl(monitor.phone, [Validators.required, Validators.pattern('^[6789][0-9]{8}$')]),
        photo: new FormControl(foto),
      });

      
    }
  }

  get name() {
    return this.monitorForm.get('name');
  }

  get email() {
    return this.monitorForm.get('email');
  }

  get phone() {
    return this.monitorForm.get('phone');
  }

  mostrarOcultarFoto(){
    if (this.mostrarFoto() == true){
      this.mostrarFoto.set(false);
    }else{
      this.mostrarFoto.set(true);
    }
  }

  onClickAceptar(){
    if (this.monitorForm.invalid) {
      return;
    }

    let id = 0;
    let monitorActual = this.monitorEditar();
    if (monitorActual != null){
      id = monitorActual.id;
    }

    let foto = '';
    if (this.monitorForm.value.photo != null){
      foto = this.monitorForm.value.photo;
    }

    let monitor = new Monitor(
      id, this.monitorForm.value.name!, this.monitorForm.value.email!, this.monitorForm.value.phone!, foto
    );

    this.guardarClick.emit(monitor);
  }

  onClickCancelar() {
    this.cancelarClick.emit();
  }
}
