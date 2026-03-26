import { ChangeDetectorRef, Component } from '@angular/core';
import { ClientService } from '../../../services/client.service/client.service';
import { Observable } from 'rxjs';
import { ClientModel } from '../../../models/client.model/client.model';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-client.component',
  templateUrl: './client.component.html',
  styleUrl: './client.component.css',
  imports: [AsyncPipe]
})
export class ClientComponent {

  /* client: any[] = []; */
  clients$!: Observable<ClientModel[]>;

  constructor(private clientService: ClientService, private cdr: ChangeDetectorRef) {
    /* this.clientService.getClient().subscribe((data) => {
      this.client = data;
      console.log(this.client);
      this.cdr.detectChanges();
    }) */
  }

  ngOnInit(){
    this.clients$ = this.clientService.getClient();

    this.cdr.detectChanges();
  }

}
