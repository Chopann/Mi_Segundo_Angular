import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientModel } from '../../models/client.model/client.model';

@Injectable({
  providedIn: 'root',
})
export class ClientService {

  constructor(private http: HttpClient) {
  }

  /* getClient() {
    return this.http.get<any[]>('clientes.json');
  } */

    getClient():Observable<ClientModel[]>{
      return this.http.get<ClientModel[]>('/clientes.json');
    }

}
