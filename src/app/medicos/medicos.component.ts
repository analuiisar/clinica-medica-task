import { Component, OnInit } from '@angular/core';
import { ModalCadastrarMedicosComponent } from '../core/lib/components/modal-cadastrar-medicos/modal-cadastrar-medicos.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'vex-lista-medicos',
  templateUrl: './medicos.component.html',
  styleUrls: ['./medicos.component.scss']
})
export class MedicosComponent implements OnInit {

  constructor(private dialog: MatDialog) { }

  ngOnInit(): void {
  }
  openDialog() {
    const dialogRef = this.dialog.open(ModalCadastrarMedicosComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }


}
