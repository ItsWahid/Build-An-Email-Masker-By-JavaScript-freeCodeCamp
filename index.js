function maskEmail(email) {
  const atIndex = email.indexOf("@");
  if (atIndex === -1) return email;

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  const masked =
    localPart[0] +
    "*".repeat(localPart.length - 2) +
    localPart[localPart.length - 1];

  return masked + domain; // ✅ Correct return
}

const email = "freecodecamp@example.com";
console.log(maskEmail(email)); // ➝ f**********p@example.com
