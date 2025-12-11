import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { delay, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) { }
  logIn(correo: string, clave: string): Observable<boolean> {
    return of(true).pipe(
      delay(1000),
      tap(() => {
        localStorage.setItem('token', 'ABC-123-TOKEN-SECRETO');
      })
    );
  }
  logOut(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/auth-demo/login']);
  }
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token'); // Retorna true si hay token, false si no
  }

  getToken(): string | null {
    return localStorage.getItem('token');
}
}