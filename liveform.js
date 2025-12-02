const form = document.getElementById("st_form");

// LIVE VALIDATION FUNCTION
// usename validation

function validatename() {
    let username = document.getElementById("name").value.trim();

    if (username === "") {
        document.getElementById("fullname").innerText = "Please enter full name";
        return false;
    }
    else if (!/^[A-Za-z ]+$/.test(username)) {
        document.getElementById("fullname").innerText = "Please enter valid name";
        return false;
    }
    else {
        document.getElementById("fullname").innerText = "";
        return true;
 }
}

// email validation
function validateemail() {
    let email = document.getElementById("email").value.trim()

    if (email === "") {
        document.getElementById("emailaddress").innerText = "Please enter the email";
        return false;
    }
    else if (!/(^[a-z0-9@%.+-]+@[a-z#@]+\.[a-z]{2,})/i.test(email)) {
        document.getElementById("emailaddress").innerText = "Please enter valid email";
        return false;
    }
    else {
        document.getElementById("emailaddress").innerText = "";
        return true;

    }
}
// password validation
function validatepass() {
    let pass = document.getElementById("pass").value.trim()

    if (pass === "") {
        document.getElementById("emailpassword").innerText = "Please enter the password";
        return false;
    }
    else if (!/^.{6,}$/.test(pass)) {
        document.getElementById("emailpassword").innerText = "Password must be at least 6 characters";
        return false;
    }
    else {
        document.getElementById("emailpassword").innerText = "";
        return true;

    }
}
// mobile validation
function validatemobile() {
    let mobile = document.querySelector("input[placeholder='Enter mobile number']").value.trim();

    if (mobile === "") {
        document.getElementById("mobileno").innerText = "Please enter Mobile number";
        return false;
    } 
     else if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileno").innerText = "mobile number must be 10 digits";
        return false;
    }
    else {
        document.getElementById("mobileno").innerText = "";
        return true;

    }
}



//LIVE EVENTS
document.getElementById("name").addEventListener("input", validatename);
document.getElementById("email").addEventListener("input", validateemail);
document.getElementById("pass").addEventListener("input", validatepass);
document.querySelector("input[placeholder='Enter mobile number']").addEventListener("input", validatemobile);


// SUBMIT EVENT
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid =
        validatename() &&
        validateemail() &&
        validatepass() &&
        validatemobile();

    if (valid) {
       document.getElementById("Result").innerText = "Form Successfully Submitted!"
    } else {
       document.getElementById("Result").innerText = "";
    }
});