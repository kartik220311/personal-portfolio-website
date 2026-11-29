document.getElementById("contactForm").onsubmit = function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (name == "") {
        alert("Please enter your name");
    } else if (email == "") {
        alert("Please enter your email");
    } else if (message == "") {
        alert("Please enter your message");
    } else {
        alert("Thank you! Your form is filled correctly.");
        this.reset();
    }
};