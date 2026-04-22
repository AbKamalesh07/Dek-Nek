const API = "http://localhost:5000/api/auth";

// SIGNUP
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    await fetch(API + "/signup", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        username: username.value,
        email: email.value,
        password: password.value
      })
    });

    alert("Signup successful");
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const res = await fetch(API + "/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    });

    const data = await res.json();
    localStorage.setItem("token", data.token);

    alert("Login success");
    window.location = "dashboard.html";
  });
}

// DASHBOARD
async function loadDashboard() {
  const token = localStorage.getItem("token");

  const res = await fetch(API + "/dashboard", {
    headers: {
      "Authorization": token
    }
  });

  const data = await res.json();
  document.getElementById("data").innerText = data;
}
function logout() {
  localStorage.removeItem("token");
  alert("Logged out!");
  window.location = "login.html";
}