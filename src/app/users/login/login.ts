
import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, Validators } from '@angular/forms';
import { merge } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',

})
export class Login {
  readonly email = new FormControl('', [Validators.required, Validators.email]);
  readonly password = new FormControl('', [Validators.required]);

  errorMessage = signal('');

  constructor() {
    merge(this.email.statusChanges, this.email.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  updateErrorMessage() {
    if (this.email.hasError('required')) this.errorMessage.set('You must enter a value');
    else if (this.email.hasError('email')) this.errorMessage.set('Not a valid email');
    else this.errorMessage.set('');
  }

  onSubmit() {
    if (this.email.invalid || this.password.invalid) return;
    const payload = { email: this.email.value, password: this.password.value };
    console.log('LOGIN =>', payload);
  }

}
