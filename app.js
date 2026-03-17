const title = document.getElementById('title');
const namefield = document.getElementById('nameField');
const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');

signUpBtn.onclick = function() {
    title.innerHTML = "sign Up";
    namefield.style.display = "block";
}

signInBtn.onclick = function() {
    title.innerHTML = "Login";
    namefield.style.display = "none";
}