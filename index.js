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

/* 
{ valid: false, failedRules: ["minimum length", "number", "uppercase letter"] }
{ valid: true, failedRules: [] }
{ valid: false, failedRules: ["uppercase letter"] }
{ valid: false, failedRules: ["number"] }
*/
