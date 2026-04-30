const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const submitButton = document.querySelector("#submit-button");

const usernameError = document.querySelector("#usernameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");
const confirmPasswordError = document.querySelector("#confirm-passwordError");


const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

usernameInput.addEventListener("input", () => {
    if(usernameInput.value.length < 3){
        usernameError.textContent = "Username must be at least 3 characters";
        usernameInput.classList.remove("success-border");
        usernameInput.classList.add("error-border");
    } else {
        usernameError.textContent = "";
        usernameInput.classList.remove("error-border");
        usernameInput.classList.add("success-border");
    }
});

emailInput.addEventListener("input", () => {
    if(emailRegEx.test(emailInput.value)){
        emailError.textContent = "";
        emailInput.classList.add("success-border");
        emailInput.classList.remove("error-border");
    } else {
        emailError.textContent = "Invalid Email Format";
        emailInput.classList.remove("success-border");
        emailInput.classList.add("error-border");
    }
});



passwordInput.addEventListener("input", () => {
    if(passwordInput.value.length < 6){
        passwordError.textContent = "Password must at least 6 characters";
        passwordInput.classList.add("error-border");
        passwordInput.classList.remove("success-border");
    } else {
        passwordError.textContent = "";
        passwordInput.classList.add("success-border");
        passwordInput.classList.remove("error-border");
    }
    checkConfirmPassword();
});

confirmPasswordInput.addEventListener("input", checkConfirmPassword);


function checkConfirmPassword() {
    if(confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === ""){
        confirmPasswordError.textContent = "Password does not match";
        confirmPasswordInput.classList.add("error-border");
        confirmPasswordInput.classList.remove("success-border");
    } else {
        confirmPasswordError.textContent = "";
        confirmPasswordInput.classList.remove("error-border");
        confirmPasswordInput.classList.add("success-border");
        
    }
}

const allInputs = [usernameInput, emailInput, passwordInput, confirmPasswordInput];

function checkValidation(){
    const allValid = allInputs.every(input => input.classList.contains("success-border"));

    submitButton.disabled = !allValid;
}

allInputs.forEach( input => {
    input.addEventListener("input", checkValidation);
});