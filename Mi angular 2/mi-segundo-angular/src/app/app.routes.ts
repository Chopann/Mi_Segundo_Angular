import { Routes } from '@angular/router';
import { CarsComponent } from './view/cars/cars.component/cars.component';
import { ClientComponent } from './view/client/client.component/client.component';

export const routes: Routes = [

    { path: 'cars', component: CarsComponent },
    { path: 'client', component: ClientComponent },
    { path: '', redirectTo: 'client', pathMatch: 'full' }    
];
