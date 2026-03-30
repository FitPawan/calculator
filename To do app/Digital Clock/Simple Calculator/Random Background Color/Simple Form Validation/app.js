let form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // page reload rokne ke liye

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passError = document.getElementById("passError");

  nameError.textContent = "";
  emailError.textContent = "";
  passError.textContent = "";

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }

  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  }

  if (password.length < 6) {
    passError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if (isValid) {
    alert("Form Submitted Successfully ✅");
    form.reset();
  }
});
