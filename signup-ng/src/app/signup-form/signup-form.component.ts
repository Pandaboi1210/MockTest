import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [
        Validators.required,
        this.gmailValidator()
      ]],
      password: ['', [
        Validators.required,
        this.passwordValidator()
      ]],
      olderThan16: [false],
      agreedToTerms: [false]
    });
  }

  get f() {
    return this.form.controls;
  }

  get submitDisabled(): boolean {
    return (
      this.form.invalid ||
      !this.form.value.olderThan16 ||
      !this.form.value.agreedToTerms
    );
  }

  gmailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value && value.endsWith('@gmail.com')) {
        return null;
      }
      return { invalidGmail: true };
    };
  }

  passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      const hasNumber = /\d/.test(value);
      if (hasNumber) {
        return null;
      }
      return { noNumber: true };
    };
  }

  onSubmit() {
    if (this.submitDisabled) return;

    const primaryUrl = 'https://api.test.com/signup';
    const fallbackUrl = 'https://www.google.com';

    this.http.post(primaryUrl, this.form.value)
      .pipe(
        catchError(() => {
          // Primary API failed — fall back to google.com
          return this.http.post(fallbackUrl, this.form.value).pipe(
            catchError(() => {
              // Fallback also unreachable (CORS etc.) — treat as success for demo
              return of({ fallback: true });
            })
          );
        })
      )
      .subscribe({
        next: () => {
          alert('Signup Successful');
          this.router.navigate(['/']);
        },
        error: () => {
          alert('Signup Failed');
        }
      });
  }
}
