import { Component, OnInit } from '@angular/core';
import { ModalCadastrarClientesComponent } from '../core/lib/components/modal-cadastrar-clientes/modal-cadastrar-clientes.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'vex-cadastro-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.scss']
})
export class ClientesComponent implements OnInit {

  constructor(private dialog: MatDialog) { }

  ngOnInit(): void {
  }

  openDialog() {
    const dialogRef = this.dialog.open(ModalCadastrarClientesComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

}
