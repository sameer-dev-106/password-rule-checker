# Password Rule Checker

A simple JavaScript password validator that checks whether a password meets three basic security rules: minimum length, at least one number, and at least one uppercase letter.

This project is part of the [roadmap.sh JavaScript Projects](https://roadmap.sh/projects/js-password-rule-checker).

## Features

- Checks whether a password contains at least 8 characters.
- Checks whether a password contains at least one number.
- Checks whether a password contains at least one uppercase letter.
- Reports all failed password rules.
- Returns a validation result with `valid` and `failedRules`.
- Keeps each validation rule in its own function.

## Functions

### 1. `hasMinimumLength(password)`

Checks whether the password contains at least 8 characters.

- **Input:** A password string.
- **Output:** `true` if the password has at least 8 characters; otherwise, `false`.

### 2. `hasNumber(password)`

Checks whether the password contains at least one numeric character (0–9).

- **Input:** A password string.
- **Output:** `true` if the password contains a number; otherwise, `false`.

### 3. `hasUppercaseLetter(password)`

Checks whether the password contains at least one uppercase letter (A–Z).

- **Input:** A password string.
- **Output:** `true` if the password contains an uppercase letter; otherwise, `false`.

### 4. `getFailedRules(password)`

Checks all password rules and returns an array containing the names of the rules that failed.

- **Input:** A password string.
- **Output:** An array of failed rule names.

Possible failed rule names:

- `"minimum length"`
- `"number"`
- `"uppercase letter"`

### 5. `validatePassword(password)`

Validates the password using `getFailedRules()` and returns an object containing the validation status and failed rules.

- **Input:** A password string.
- **Output:** An object with:
  - `valid`: `true` if all rules pass; otherwise, `false`.
  - `failedRules`: An array of failed rule names.

## Code

```javascript
const hasMinimumLength = (password) => password.length >= 8;

const hasNumber = (password) => {
  for (const character of password) {
    if (character >= "0" && character <= "9") return true;
  }
  return false;
};

const hasUppercaseLetter = (password) => {
  for (const character of password) {
    if (character >= "A" && character <= "Z") return true;
  }
  return false;
};

const getFailedRules = (password) => {
  const failedRules = [];

  if (!hasMinimumLength(password)) failedRules.push("minimum length");
  if (!hasNumber(password)) failedRules.push("number");
  if (!hasUppercaseLetter(password)) failedRules.push("uppercase letter");

  return failedRules;
};

const validatePassword = (password) => {
  const failedRules = getFailedRules(password);

  return {
    valid: failedRules.length === 0,
    failedRules,
  };
};

console.log(validatePassword("hello"));
console.log(validatePassword("Hello123"));
console.log(validatePassword("hello123"));
console.log(validatePassword("HELLOABC"));
```

## Expected Output

```text
{ valid: false, failedRules: ["minimum length", "number", "uppercase letter"] }
{ valid: true, failedRules: [] }
{ valid: false, failedRules: ["uppercase letter"] }
{ valid: false, failedRules: ["number"] }
```

## How to Run

1. Clone this repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project folder:

   ```bash
   cd password-rule-checker
   ```

3. Run the JavaScript file using Node.js:

   ```bash
   node index.js
   ```

## Concepts Practiced

- JavaScript Functions
- Arrow Functions
- String Properties
- `for...of` Loop
- Conditional Statements
- Comparison Operators
- Arrays and `push()`
- Array Length
- Objects
- Function Reusability
- Boolean Logic

## Project Reference

[roadmap.sh - Password Rule Checker](https://roadmap.sh/projects/js-password-rule-checker)

---

**Built with JavaScript**.
