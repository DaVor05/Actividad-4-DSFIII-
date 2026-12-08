import { Component, TemplateRef, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgbCollapseModule, NgbDropdownModule, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgbCollapseModule, NgbDropdownModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  auth = inject(AuthService);
  private router = inject(Router);
  private modalService = inject(NgbModal);
  menuCerrado = true;

  cerrarNavEnMovil(): void {
    this.menuCerrado = true;
  }

  confirmarCerrarSesion(modal: TemplateRef<unknown>): void {
    this.cerrarNavEnMovil();
    this.modalService.open(modal).result.then(
      () => {
        this.auth.logout();
        this.router.navigate(['/inicio']);
      },
      () => {
        // Cancelado por el usuario
      }
    );
  }
}