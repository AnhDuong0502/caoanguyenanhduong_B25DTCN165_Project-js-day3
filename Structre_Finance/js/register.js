
let users = JSON.parse(localStorage.getItem("users")) || [];

let emailInput = document.getElementById('acount-input');
let passwordInput = document.getElementById('password-input');
let confirmInput = document.getElementById('password-input-again');
let form = document.getElementById('form');

let errEmail = document.getElementById('error-email');
let errPassword = document.getElementById('error-password');
let errConfirm = document.getElementById('error-confirm');
let successMsg = document.getElementById("success-msg");

function checkEmail(email){
    return email.includes("@") && email.includes(".");
}

function confirmSingUp(){

    let flag = true;

    errEmail.style.display = 'none';
    errPassword.style.display = 'none';
    errConfirm.style.display = 'none';

    emailInput.classList.remove("errinput");
    passwordInput.classList.remove("errinput");
    confirmInput.classList.remove("errinput");


    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    let confirmPassword = confirmInput.value.trim();

   
    if(email === ''){
        errEmail.innerText = 'Please enter email';
        errEmail.style.display = 'block';
        emailInput.classList.add("errinput");
        flag = false;
    } 
    else if(!checkEmail(email)){
        errEmail.innerText = 'Email is not in the correct format';
        errEmail.style.display = 'block';
        emailInput.classList.add("errinput");
        flag = false;
    }

   
    if(password === ''){
        errPassword.innerText = 'Please enter password';
        errPassword.style.display = 'block';
        passwordInput.classList.add("errinput");
        flag = false;
    } 
    else if(password.length < 6){
        errPassword.innerText = 'Password must be at least 6 characters';
        errPassword.style.display = 'block';
        passwordInput.classList.add("errinput");
        flag = false;
    }

    if(confirmPassword === ''){
        errConfirm.innerText = 'Please confirm password';
        errConfirm.style.display = 'block';
        confirmInput.classList.add("errinput");
        flag = false;
    }
    else if(confirmPassword !== password){
        errConfirm.innerText = 'Password does not match';
        errConfirm.style.display = 'block';
        confirmInput.classList.add("errinput");
        flag = false;
    }

    let isExist = users.some(user => user.email === email);
    if(isExist){
        errEmail.innerText = "Email already exists";
        errEmail.style.display = "block";
        emailInput.classList.add("errinput");
        flag = false;
    }

   
    if(flag){
        
        let newUser = {
            email: email,
            password: password
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        successMsg.style.display = 'block';
        form.reset();
       
        setTimeout(() => {
         window.location.href = "login.html";
        }, 1000);

    }
}