import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle implements OnInit {
  private apiService = inject(ApiService);
  private router = inject(Router);

  id = input.required<string>();

  personaje = signal<Personaje | null>(null);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const numeroId = Number(this.id());
    if (Number.isNaN(numeroId)) {
      this.error.set('El ID del personaje no es válido.');
      this.cargando.set(false);
      return;
    }

    this.apiService.getById(numeroId).subscribe({
      next: (data) => {
        this.personaje.set(data);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'No se pudo cargar el detalle.');
        this.cargando.set(false);
      }
    });
  }

  volver(): void {
    this.router.navigate(['/catalogo']);
  }
}