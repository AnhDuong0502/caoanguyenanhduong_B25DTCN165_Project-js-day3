let users = JSON.parse(localStorage.getItem("users")) || [];
let form=document.getElementById('form');
let successMsg=document.getElementById('success-msg');
let emailInput = document.getElementById("acount-input");
let passwordInput = document.getElementById("password-input");
let erremail=document.getElementById('error-email');
let errpassword=document.getElementById('error-password')
function login(){
    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    erremail.style.display='none'
    errpassword.style.display='none';
    if(email===''){
        erremail.style.display='block'
        emailInput.classList.add("errinput");
        return;
    }
    if(password===''){
        errpassword.style.display='block'
        passwordInput.classList.add("errinput");
        return;
    }
    let user= users.find(u=>u.email===email);
    if(!user){
        erremail.innerText=" Account does not exist."
        erremail.style.display='block'
        emailInput.classList.add("errinput");
        return;
    }
    if(user.password!==password){
        errpassword.innerText=" Incorrect password"
        errpassword.style.display='block'
        passwordInput.classList.add("errinput");
        return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    successMsg.style.display='block'
    setTimeout(() => {
        window.location.href = "../index.html";
    }, 1000);

}
