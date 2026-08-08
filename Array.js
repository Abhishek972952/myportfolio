const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});



emailjs.init({
    publicKey: "8UgL63DUY7XkZx_sF"
});




const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();


    
    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields.");
        return;
    }


    

    const namePattern = /^[A-Za-z]+(?:\s[A-Za-z]+)+$/;

    if (!namePattern.test(name)) {
        alert("Please enter your proper full name. Example: Abhinash Mishra");
        return;
    }


    

    const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid .com email address.");
        return;
    }


    
    const messagePattern = /^[A-Za-z0-9 .,!?'"()\-]+$/;

    if (!messagePattern.test(message)) {
        alert("Please enter a proper message.");
        return;
    }


    
    if (message.length < 5) {
        alert("Message must contain at least 5 characters.");
        return;
    }


    
    const lettersOnly = message.replace(/[^A-Za-z]/g, "");

    if (lettersOnly.length < 3) {
        alert("Please enter a proper message.");
        return;
    }


    

    const randomMessages = [
        "asdf",
        "asdfgh",
        "asdfghjkl",
        "qwerty",
        "qwertyuiop",
        "zxcvbnm",
        "cvbnm",
        "cvbnmcvbnm",
        "aaaaaa",
        "bbbbbb",
        "cccccc",
        "xxxxxx",
        "abcdef",
        "abcdefg",
        "123456",
        "123456789",
        "test",
        "testing"
    ];

    const messageLower = message
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    if (randomMessages.includes(messageLower)) {
        alert("Please enter a meaningful message.");
        return;
    }


    

    if (/^(.)\1+$/.test(messageLower)) {
        alert("Please enter a meaningful message.");
        return;
    }


    

    const letterCount = (message.match(/[a-zA-Z]/g) || []).length;
    const numberCount = (message.match(/[0-9]/g) || []).length;
    const specialCount = (message.match(/[.,!?'"()\-]/g) || []).length;

    if (
        letterCount > 0 &&
        specialCount > letterCount
    ) {
        alert("Please enter a meaningful message.");
        return;
    }


    

    const templateParams = {
        from_name: name,
        from_email: email,
        message: message
    };


     

    emailjs.send(
        "service_h000x6b",
        "template_56ucjab",
        templateParams
    )

    .then(function (response) {

        console.log(
            "SUCCESS!",
            response.status,
            response.text
        );

        alert("✅ Message sent successfully!");

        form.reset();

    })

    .catch(function (error) {

        console.error("FAILED...", error);

        alert("❌ Failed to send message. Please try again.");

    });

});