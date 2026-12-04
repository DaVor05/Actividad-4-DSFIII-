import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  tituloNota = '';
  hayCambios = false;

  marcarCambio(): void {
    this.hayCambios = true;
  }

  guardar(): void {
    this.hayCambios = false;
    alert('Cambios guardados.');
  }
}