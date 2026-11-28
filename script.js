let checkInputValidity = (e) => {
    let input = e.target; 
    let errorMessage = input.nextElementSibling;

    if (input.value.length == 1){
        errorMessage.textContent = input.id[0].toUpperCase() + input.id.slice(1) + " requires minimum 2 characters.";
        input.style.border = "1px solid #ff3f3f";
    } else if (input.value.length >= 30){
        errorMessage.textContent = "Value must be less than 30 characters.";
        input.style.border = "1px solid #ff3f3f";
    } else if (input.value.length == 0){
        errorMessage.textContent = "* This field is required.";
        input.style.border = "1px solid #ff3f3f";
    } else if (! input.checkValidity()){
        errorMessage.textContent = "Please enter a valid " + input.id + ".";
        input.style.border = "1px solid #ff3f3f";
    } else {
        errorMessage.textContent = "";
        input.style.border = "1px solid #E5E7EB";
    }
}

let checkPhoneValidity = (e) => {
    let input = e.target; 
    let errorMessage = input.nextElementSibling;

    if (input.value.length == 0) {
        errorMessage.textContent = "* This field is required.";
        input.style.border = "1px solid #ff3f3f";
    } else if (! input.checkValidity()){
        errorMessage.textContent = "Please enter a valid phone number.";
        input.style.border = "1px solid #ff3f3f";
    } else {
        errorMessage.textContent = "";
        input.style.border = "1px solid #E5E7EB";
    }
}

let checkPasswordValidity = (e) => {
    let input;

    if (e == undefined){
        input = document.getElementById("confirm-password");
    } else {
        input = document.getElementById("password"); 
    }

    let errorMessage = input.nextElementSibling;

    if (input.value.length === 0) {
        errorMessage.textContent = "* This field is required.";
        input.style.border = "1px solid #ff3f3f";
    } else if (input.value.length < 8) {
        errorMessage.textContent = "Your password must contain at least 8 characters.";
        input.style.border = "1px solid #ff3f3f";
    } else if (!input.checkValidity()){
        errorMessage.textContent = "Password must contain 1 uppercase character, 1 lowercase character, 1 number and 1 symbol.";
        input.style.border = "1px solid #ff3f3f";
    } else {
        errorMessage.textContent = "";
        input.style.border = "1px solid #E5E7EB";
    }
}

const checkPasswordConfirmationValidity = () => {
    const errorMessage = passwordConfirmation.nextElementSibling;

    if (passwordConfirmation.value !== password.value){
        errorMessage.textContent = "Passwords entered do not match.";
        passwordConfirmation.style.border = "1px solid #ff3f3f";
        passwordConfirmation.setCustomValidity("Passwords do not match.");
    } else {
        errorMessage.textContent = "";
        passwordConfirmation.style.border = "1px solid #E5E7EB";
        passwordConfirmation.setCustomValidity("");
    }
}

const validateForm = (e) => {
    e.preventDefault(); 
    
    // Check that all HTML validation rules are satisfied
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Check that the passwords match
    if (password.value !== passwordConfirmation.value) {
        checkPasswordConfirmationValidity();
        passwordConfirmation.focus();
        return;
    }

    // All validation passed - navigate to success page
    window.location.href = "./success.html";
}

const firstName = document.getElementById("name");
firstName.addEventListener("input", checkInputValidity);

const surname = document.getElementById("surname");
surname.addEventListener("input", checkInputValidity);

const email = document.getElementById("email");
email.addEventListener("input", checkInputValidity);

const phone = document.getElementById("phone");
phone.addEventListener("input", checkPhoneValidity);

const password = document.getElementById("password");
password.addEventListener("input", checkPasswordValidity);
password.addEventListener("input", checkPasswordConfirmationValidity);

const passwordConfirmation = document.getElementById("confirm-password");
passwordConfirmation.addEventListener("input", checkPasswordConfirmationValidity);

const form = document.getElementById("form");
form.addEventListener("submit", validateForm);