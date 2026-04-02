let select = document.getElementById("user-menu");
let modal = document.getElementById("logout-modal");

let btnCancel = document.getElementById("cancel-logout");
let btnConfirm = document.getElementById("confirm-logout");

select.addEventListener("change", function(e){
    if(e.target.value === "logout"){
        modal.classList.add("show");
    }
});

btnCancel.onclick = function(){
    modal.classList.remove("show");
    select.value = "";
};

// xác nhận logout
btnConfirm.onclick = function(){
    localStorage.removeItem("currentUser");
    window.location.href = "./pages/login.html";
};