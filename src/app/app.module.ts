import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { VexModule } from '../@vex/vex.module';
import { HttpClientModule } from '@angular/common/http';
import { CustomLayoutModule } from './custom-layout/custom-layout.module';
import { ClientesComponent } from './clientes/clientes.component';
import { MedicosComponent } from './medicos/medicos.component';
import { ModalCadastrarClientesComponent } from './core/lib/components/modal-cadastrar-clientes/modal-cadastrar-clientes.component';
import { ModalCadastrarMedicosComponent } from './core/lib/components/modal-cadastrar-medicos/modal-cadastrar-medicos.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [AppComponent, ClientesComponent, MedicosComponent, ModalCadastrarClientesComponent, ModalCadastrarMedicosComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatDialogModule, 
    MatButtonModule,
    
    // Vex
    VexModule,
    CustomLayoutModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
