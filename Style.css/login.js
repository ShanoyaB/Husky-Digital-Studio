document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("loginForm");

    if (form) {
        form.addEventListener("submit", loginUser);
    }

    let isLoggedIn = localStorage.getItem("loggedIn");

    if (isLoggedIn === "true") {
        window.location.href = "/Codes/home.html";
    }
});

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("psw").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No account found. Please register first.");
        window.location.href = "/Codes/signin.html";
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        alert("Login successful!");
        localStorage.setItem("loggedIn", "true");
        window.location.href = "/Codes/home.html";
    } else {
        alert("Invalid email or password.");
    }
}