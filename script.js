function validatePassword(){
    const errorMessage = document.getElementById("errorMessage");

    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    if(username === 'nikhil' && password === '1234'){
        errorMessage.textContent=''
        window.location.href="prime.html";
        return false;
    }
    else{
        errorMessage.textContent='invalid username or password'
        return false;

    }
}