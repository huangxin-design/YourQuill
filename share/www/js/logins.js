$(document).ready(function(){
    $("#NoJavascript").hide();
    $("#weAreLocalUser").hide();
    updateLogin();
    if(!hasTabbar){
        $("#tabbar-hr").hide();
        $("#tabbar-row").hide();
    }
});

const userInput = document.getElementById("user");
const passInput = document.getElementById("pass");
const loginBtn = document.getElementById("login");
const logoutBtn = document.getElementById("logout");
const userName  = document.getElementById("USERNAME");

function updateLogin() {
    if(isLoggedIn){
        $("#pleaseLogin").hide();
        $("#weAreLoggedIn").show();                
    } else {
        $("#pleaseLogin").show();
        $("#weAreLoggedIn").hide();                
    }
}

userInput.addEventListener("keydown", (evt) => {
    if(evt.key == 'Enter'){
        passInput.focus();
    }
});

passInput.addEventListener("keydown", (evt) => {
    if(evt.key == 'Enter'){
        doLogin();
    }
});

loginBtn.addEventListener("click", doLogin);
logoutBtn.addEventListener("click", doLogout);

async function doLogin(){
    const formData  = new FormData;
    formData.append("user", userInput.value);
    formData.append("pass", passInput.value);
    
    let user = userInput.value;
    let pass = passInput.value;
    
    console.log("User is: " + userInput.value);
    console.log("Password is: " + passInput.value);
    
    let body    = 'user=' + encodeURIComponent(userInput.value) + '&'
            + 'pass=' + encodeURIComponent(passInput.value);

    const response = await fetch(pathRewrite(window.location,  "/api/user/login" ), {
        method: 'POST',
        body: body
    });
    
    
    if(response.status != 200)
        return;
    
    const result    = await response.json();
    if(result.user == 0)
        return ;
    
    isLoggedIn = 1;
    user            = result.ukey;
    userName.innerText   = user;
    updateLogin();


    //const result    = await response.json();
    console.log(result);
}

async function doLogout() {
    const response = await fetch(pathRewrite(window.location,  "/api/user/logout" ), {
        method: 'POST'
    });
    
    user        = '';
    userName.text   = '';
    isLoggedIn = 0;
    updateLogin();
}

