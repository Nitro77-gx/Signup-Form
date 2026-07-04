var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var signupBtn = document.getElementById("signupBtn");

var signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", function (event) {

    event.preventDefault();

    if (nameInput.value == "") {
        alert("Please enter your name");
    }
    else if (emailInput.value == "") {
        alert("Please enter your email");
    }
    else if (emailInput.value.indexOf("@") == -1 || emailInput.value.indexOf(".") == -1) {
        alert("Enter a valid email");
    }
    else if (passwordInput.value.length < 6) {
        alert("Password must be at least 6 characters");
    }
    else {
        alert("Registration Successful");
    }

});