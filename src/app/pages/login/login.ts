import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = '';
  password = '';
  errorLogin = signal<string | null>(null);

  iniciarSesion(): void {
    const ok = this.auth.login(this.usuario.trim(), this.password);
    if (ok) {
      this.errorLogin.set(null);
      this.router.navigate(['/admin']);
    } else {
      this.errorLogin.set('Usuario o contraseña incorrectos.');
    }
  }
}