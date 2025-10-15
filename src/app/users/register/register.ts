import { Component, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  // Strongly-typed form controls to allow dot-access in the template (f.email)
  form: FormGroup<{
    name: FormControl<string>;
    email: FormControl<string>;
    password: FormControl<string>;
    confirmPassword: FormControl<string>;
  }>;

  passwordMismatch = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.nonNullable.group({
      name: this.fb.nonNullable.control('', { validators: [Validators.required] }),
      email: this.fb.nonNullable.control('', { validators: [Validators.required, Validators.email] }),
      password: this.fb.nonNullable.control('', { validators: [Validators.required, Validators.minLength(6)] }),
      confirmPassword: this.fb.nonNullable.control('', { validators: [Validators.required] }),
    }) as FormGroup<{
      name: FormControl<string>;
      email: FormControl<string>;
      password: FormControl<string>;
      confirmPassword: FormControl<string>;
    }>;
  }

  submit() {
    this.passwordMismatch = false;
    if (this.form.invalid) return;

    const { password, confirmPassword } = this.form.getRawValue();
    if (password !== confirmPassword) { this.passwordMismatch = true; return; }

    console.log('REGISTER =>', this.form.getRawValue());
    this.form.reset();
  }

  get f() {
    return this.form.controls as {
      name: FormControl<string>;
      email: FormControl<string>;
      password: FormControl<string>;
      confirmPassword: FormControl<string>;
    };
  }
}

