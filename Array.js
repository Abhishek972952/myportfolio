// function abhi(){
//     let fruts=["apple","mango","bananna"]
//     fruts.pop()
//     console.log(fruts);
    
// }
// abhi()

emailjs.init("8UgL63DUY7XkZx_sF");

// Contact Form
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send(
        "service_h000x6b",
        "template_56ucjab",
        templateParams
    )
    .then(function () {
        alert("✅ Message sent successfully!");
        form.reset();
    })
    .catch(function (error) {
        alert("❌ Failed to send message.");
        console.error(error);
    });
});