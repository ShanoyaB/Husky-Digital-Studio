//JavaScript for validation
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("new-email").value;
    let password = document.getElementById("new-psw").value;
    let confirmPassword = document.getElementById("confirm-psw").value;
    let interest = document.getElementById("interest").value;

    if (!name || !email || !username || !password) {
        alert("Please fill in all fields.");
        return;
    } else if (password !== confirmPassword) {
        alert("Passwords do not match.");
        event.preventDefault();
        return;
    }



    let user = {
        name: name,
        email: email,
        username: username,
        password: password,
        interest: interest
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful! Please login.");
    window.location.href = "/Codes/login.html";
}