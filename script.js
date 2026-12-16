
document.querySelectorAll("#year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


const contactForm = document.getElementById("contactForm");

if (contactForm) {

    
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const visitorName = document.getElementById("name").value.trim();

        alert("Thank you, " + visitorName +
              "! Your demo message has been submitted.");

        contactForm.reset();
    });

    
    document.getElementById("alertButton")
        .addEventListener("click", function() {

            alert("Hello! Thank you for visiting my portfolio website.");

        });
}