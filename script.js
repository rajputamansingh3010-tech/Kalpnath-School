
let selectedRole = "Admin";

function setRole(role) {
  selectedRole = role;

  document.getElementById("roleTitle").textContent =
    role + " Login";

  document.getElementById("message").textContent = "";
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    document.getElementById("message").textContent =
      "Please enter email and password.";
    return;
  }

  document.getElementById("message").textContent =
    selectedRole + " login system will connect with Firebase soon.";
});
