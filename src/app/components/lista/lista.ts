import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista implements OnInit {
  private apiService = inject(ApiService);

  personajes = signal<Personaje[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.apiService.getAll().subscribe({
      next: (resp) => {
        this.personajes.set(resp.results);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'Ocurrió un error al cargar los datos.');
        this.cargando.set(false);
      }
    });
  }
}