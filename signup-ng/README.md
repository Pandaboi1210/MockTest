# signup-ng — Angular 14 Reactive Form

## Setup

```bash
npm install
ng serve
```

Open http://localhost:4200

## Build

```bash
ng build
```

## Structure

```
src/
  app/
    signup-form/
      signup-form.component.ts   # FormGroup, submit logic
      signup-form.component.html # Template with reactive bindings
      signup-form.component.css  # Styles
    validators.ts                # gmailValidator, passwordHasDigitValidator
    signup.service.ts            # HttpClient POST to https://api.test.com/signup
    app.module.ts                # ReactiveFormsModule, HttpClientModule
```

## Validation Rules

| Field       | Rule                                      |
|-------------|-------------------------------------------|
| username    | Required                                  |
| email       | Required + must end with `@gmail.com`     |
| password    | Required + must contain at least one digit|
| olderThan16 | Must be checked (true)                    |
| agreedToTerms| Must be checked (true)                   |

Submit button is disabled unless all fields are valid AND both checkboxes are checked.
