document.getElementById("contacts-form").onsubmit = () => {

    let isValid = true;

    // Clear all errors
    clearErrors();

    // Validate first name
    let fname = document.getElementById("fname").value.trim();
    if (fname === "") {
        document.getElementById("err-fname").style.display = "block";
        isValid = false;
    }

    // Validate last name
    let lname = document.getElementById("lname").value.trim();
    if (lname === "") {
        document.getElementById("err-lname").style.display = "block";
        isValid = false;
    }

    let met = document.getElementById("met").value;
    if (met == "none") {
        document.getElementById("err-met").style.display = "block";
        isValid = false;
    }

    let email = document.getElementById("email").value.trim();
   if (email !== "" && !(email.includes("@") && email.includes("."))) {
    document.getElementById("err-email").style.display = "block";
    isValid = false;
}

    let url = document.getElementById("linkedIn").value.trim();
    if (url !== "" && !url.startsWith("https://linkedin.com/in/")) {
        document.getElementById("err-linkedIn").style.display = "block";
        isValid = false;
 }
        return isValid;
   
}

function clearErrors() {
    let errors = document.getElementsByClassName("err");
    for (let i = 0; i < errors.length; i++) {
        errors[i].style.display = "none";
    }
}