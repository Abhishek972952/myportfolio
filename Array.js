// function abhi(){
//     let fruts=["apple","mango","bananna"]
//     fruts.pop()
//     console.log(fruts);
    
// }
// abhi()

emailjs.init("GuEQjYBU4smd3rOf");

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
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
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