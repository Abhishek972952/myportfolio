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


/* ================= EMAILJS ================= */

emailjs.init({
    publicKey: "8UgL63DUY7XkZx_sF"
});


const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();


    /* NAME */

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    const namePattern = /^[A-Z][a-z]+(?:\s[A-Z][a-z]+)+$/;

if (!namePattern.test(name)) {
    alert("Please enter your full name with the first letter of each name capitalized. Example: Abhishek Mishra");
    return;
}

    /* EMAIL */

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    const emailPattern =
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }


    /* MESSAGE */

    if (message === "") {
        alert("Please enter your message.");
        return;
    }

    if (message.length < 10) {
        alert("Please write a meaningful message of at least 10 characters.");
        return;
    }

    if (message.length > 500) {
        alert("Message must be less than 500 characters.");
        return;
    }


    /* BLOCK RANDOM KEYBOARD TEXT */

    const blockedPatterns = [
        "asdf",
        "asdfg",
        "asdfgh",
        "asdfghjkl",
        "qwer",
        "qwerty",
        "qwertyuiop",
        "zxcv",
        "zxcvbnm",
        "poiuy",
        "lkjhg",
        "mnbvc",
        "abcdef",
        "abcdefg",
        "123456",
        "123456789",
        "testing",
        "test message",
        "dummy message"
    ];

    const messageLower = message
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");


    for (const pattern of blockedPatterns) {

        if (messageLower.includes(pattern)) {
            alert("Please enter a meaningful message.");
            return;
        }

    }


    /* BLOCK REPEATED CHARACTERS */

    if (/(.)\1{3,}/i.test(message)) {
        alert("Please enter a meaningful message.");
        return;
    }


    /* CHECK WORDS */

    const words = message
        .split(/\s+/)
        .filter(word => /[A-Za-z]/.test(word));


    if (words.length < 3) {
        alert("Please write at least 3 meaningful words.");
        return;
    }


    /* CHECK LETTERS */

    const letters =
        (message.match(/[A-Za-z]/g) || []).length;

    if (letters < 6) {
        alert("Please enter a meaningful message.");
        return;
    }


    /* ================= SEND EMAIL ================= */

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

    .then(function(response) {

        console.log(
            "SUCCESS:",
            response.status,
            response.text
        );

        alert("✅ Message sent successfully!");

        form.reset();

    })

    .catch(function(error) {

        console.error(
            "EMAILJS ERROR:",
            error
        );

        alert(
            "❌ Failed to send message.\n\nPlease check your EmailJS Service ID, Template ID and Public Key."
        );

    });

});