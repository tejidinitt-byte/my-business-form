// Initialize EmailJS
(function() {
    emailjs.init("VIY55FfEDT6QrU88T"); // replace with your EmailJS public key
})();

document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const status = document.getElementById("status");
    status.innerHTML = "Sending...";

    emailjs.sendForm("service_ivwi1ik", "template_7l7hx3a", this)
        .then(function() {
            status.innerHTML = "Message sent successfully!";
            document.getElementById("contact-form").restemplate_7l7hx3aet();
        }, function(error) {
            status.innerHTML = "Failed to send message.";
            console.error("Error:", error);
        });
});