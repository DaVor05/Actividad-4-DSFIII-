import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../services/api';
import { InfoPaginacion, Personaje } from '../../interfaces/personaje.interface';
import { Tarjeta } from '../tarjeta/tarjeta';

@Component({
  selector: 'app-lista',
  imports: [Tarjeta, NgbPaginationModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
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
}