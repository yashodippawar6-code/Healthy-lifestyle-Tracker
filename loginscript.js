// Set correct username and password
const correctUsername = "Yash";
const correctPassword = "1010";

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errorMsg");

    if (username === correctUsername && password === correctPassword) {
        window.location.href = "dashboard.html"; // Redirect to the home page
    } else {
        errorMsg.textContent = "Invalid username or password. Please try again.";
    }
});