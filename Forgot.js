function changePassword() {

    let newPassword = document.getElementById("newPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let message = document.getElementById("message");

    if (newPassword === "" || confirmPassword === "") {
        message.style.color = "red";
        message.innerHTML = "Please fill all fields.";
        return;
    }

    if (newPassword.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters.";
        return;
    }

    if (newPassword !== confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match.";
        return;
    }

    // Password Update
    localStorage.setItem("password", newPassword);

    message.style.color = "green";
    message.innerHTML = "Password updated successfully!";

    // 2 सेकंड बाद Login Page पर भेजें
    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
}