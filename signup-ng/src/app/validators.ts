import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Email must end with @gmail.com */
export function gmailValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';
    const valid = /^[^\s@]+@gmail\.com$/i.test(value.trim());
    return valid ? null : { notGmail: true };
  };
}

/** Password must contain at least one digit */
export function passwordHasDigitValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';
    const valid = /\d/.test(value);
    return valid ? null : { noDigit: true };
  };
}
