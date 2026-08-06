function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Default Username
    const savedUsername = "";

    // Forgot Password se save hua password
    const savedPassword = localStorage.getItem("password");

    if (username === savedUsername && password === savedPassword) {
        alert("Login Successful");
        window.location.href = "Array.html";
    } else {
        alert("Invalid Username or Password");
    }
}
