import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CarModel } from '../../models/car.model/car.model';

@Injectable({
  providedIn: 'root',
})
export class CarService {

  constructor(private http: HttpClient) {
  }

  /* getCars() {
    return this.http.get<any[]>('car.json');
  } */

    getCars(): Observable<CarModel[]>{
      return this.http.get<CarModel[]>('/car.json');

    }
  
}

