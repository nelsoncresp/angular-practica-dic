import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  isLoading = false;
  loginForm = new FormGroup({
    correo: new FormControl('admin@test.com', [Validators.required, Validators.email]),
    clave: new FormControl('123456', [Validators.required])
  })
  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
  }
  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { correo, clave } = this.loginForm.value;
      this.authService.logIn(correo!, clave!).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/auth-demo/admin']);
        },
        error: () => {
          this.isLoading = false;
        }
      })
    }
  }

}
