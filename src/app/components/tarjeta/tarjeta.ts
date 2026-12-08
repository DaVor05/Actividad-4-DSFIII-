import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-tarjeta',
  imports: [RouterLink],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {
  personaje = input.required<Personaje>();
  quitar = output<number>();

  onQuitar(): void {
    this.quitar.emit(this.personaje().id);
  }
}