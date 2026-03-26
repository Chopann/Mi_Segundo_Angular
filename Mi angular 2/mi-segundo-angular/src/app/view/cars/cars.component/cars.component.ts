import { ChangeDetectorRef, Component } from '@angular/core';
import { CarService } from '../../../services/car.service/car.service';
import { Observable } from 'rxjs';
import { CarModel } from '../../../models/car.model/car.model';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-cars.component',
  templateUrl: './cars.component.html',
  styleUrl: './cars.component.css',
  imports: [AsyncPipe]
})
export class CarsComponent {
  /* car: any[] = []; */
  cars$!: Observable<CarModel[]>;

  constructor(private carService: CarService, private cdr: ChangeDetectorRef) {
    /* this.carService.getCars().subscribe((data) => {
      this.car = data;
      console.log(this.car);
      this.cdr.detectChanges();
    }) */

  }

  ngOnInit(){
    this.cars$ = this.carService.getCars();

    this.cdr.detectChanges();
  }
}


