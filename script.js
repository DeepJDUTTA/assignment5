document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop form submission

  // Get values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();
  let message = document.getElementById("message").value.trim();

  // Error elements
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let confirmPasswordError = document.getElementById("confirmPasswordError");
  let messageError = document.getElementById("messageError");

  // Reset errors
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";
  messageError.textContent = "";

  let valid = true;

  // Name validation
  if (name === "") {
    nameError.textContent = "Name is required";
    valid = false;
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    valid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Invalid email format";
    valid = false;
  }

  // Password validation
  if (password === "") {
    passwordError.textContent = "Password is required";
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    valid = false;
  }

  // Confirm password
  if (confirmPassword === "") {
    confirmPasswordError.textContent = "Please confirm password";
    valid = false;
  } else if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match";
    valid = false;
  }

  // Message validation
  if (message === "") {
    messageError.textContent = "Message is required";
    valid = false;
  }

  // If everything is valid
  if (valid) {
    alert("Form submitted successfully!");
    document.getElementById("regForm").reset();
  }
});
