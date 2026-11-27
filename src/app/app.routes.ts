import { Routes } from '@angular/router';
import { Actividades } from './components/actividades/actividades';
import { Monitores } from './components/monitores/monitores';


export const routes: Routes = [
    {path: '', redirectTo: 'actividades', pathMatch: 'full'},
    {path: 'actividades', component: Actividades},
    {path: 'monitores', component: Monitores}
];
