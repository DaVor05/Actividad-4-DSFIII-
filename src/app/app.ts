import { Component, TemplateRef, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { NgbCollapseModule, NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgbCollapseModule, NgbDropdownModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('menuLateral', [
      state('cerrado', style({ transform: 'translateX(-100%)', visibility: 'hidden' })),
      state('abierto', style({ transform: 'translateX(0)', visibility: 'visible' })),
      transition('cerrado <=> abierto', animate('250ms ease-in-out'))
    ])
  ]
})
export class App {
  auth = inject(AuthService);
  private router = inject(Router);
  private modalService = inject(NgbModal);

  menuCerrado = true;
  estadoMenu: 'abierto' | 'cerrado' = 'cerrado';

  alternarMenuLateral(): void {
    this.estadoMenu = this.estadoMenu === 'abierto' ? 'cerrado' : 'abierto';
  }

  cerrarMenuLateral(): void {
    this.estadoMenu = 'cerrado';
  }

  cerrarNavEnMovil(): void {
    this.menuCerrado = true;
  }

  confirmarCerrarSesion(modal: TemplateRef<unknown>): void {
    this.cerrarNavEnMovil();
    this.cerrarMenuLateral();
    this.modalService.open(modal).result.then(
      () => {
        this.auth.logout();
        this.router.navigate(['/inicio']);
      },
      () => {}
    );
  }
}