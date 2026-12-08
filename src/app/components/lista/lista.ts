import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { animate, style, transition, trigger } from '@angular/animations';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api';
import { InfoPaginacion, Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';
import { listaAnimacion } from '../../animations/lista.animation';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta, NgbPaginationModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
  animations: [
    listaAnimacion,
    trigger('salidaElemento', [
      transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'scale(0.85)' }))
      ])
    ])
  ]
})
export class Lista implements OnInit {
  private apiService = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  personajes = signal<Personaje[]>([]);
  info = signal<InfoPaginacion | null>(null);
  paginaActual = signal<number>(1);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const pagParam = Number(params.get('pagina'));
      const pagina = pagParam > 0 ? pagParam : 1;
      this.paginaActual.set(pagina);
      this.cargarPagina(pagina);
    });
  }

  cargarPagina(pagina: number): void {
    this.cargando.set(true);
    this.error.set(null);

    this.apiService.getAll(pagina).subscribe({
      next: (resp) => {
        this.personajes.set(resp.results);
        this.info.set(resp.info);
        this.cargando.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message || 'No se pudo obtener la información');
        this.cargando.set(false);
      }
    });
  }

  alCambiarPagina(nuevaPagina: number): void {
    this.router.navigate([], {
      queryParams: { pagina: nuevaPagina },
      queryParamsHandling: 'merge'
    });
  }

  quitarPersonaje(id: number): void {
    this.personajes.update((actuales) => actuales.filter((p) => p.id !== id));
  }
}