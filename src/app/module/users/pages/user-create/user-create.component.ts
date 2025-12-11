import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserLocalService } from 'src/app/services/user-local.service';

interface UserForm {
  nombre: FormControl<string>;
  apellido: FormControl<string>;
  email: FormControl<string>;
  edad: FormControl<number>;
}

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.scss']
})

export class UserCreateComponent {
  createForm = new FormGroup<UserForm>({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    apellido: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    edad: new FormControl(0, { nonNullable: true, validators: [Validators.required, Validators.min(18)] })
  });

  constructor(private router: Router, private userService: UserLocalService) { }

  onSubmit() {
    if (this.createForm.valid) {
      const newUser = this.createForm.value;
      // @ts-ignore
      this.userService.addUser(newUser).subscribe(() => {
        this.router.navigate(['/users']);
      });
    } else {
      alert("Formulario inválido")
    }
  }
}