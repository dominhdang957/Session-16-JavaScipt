const formLogin = document.querySelector("#login-form");
const emailInputLogin = document.querySelector("#email");
const passwordInputLogin = document.querySelector("#password");
const btnLogin = document.querySelector("#btn-login");

formLogin.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputEmail =  emailInputLogin.value;
    const inputPassword = passwordInputLogin.value;
    user = {
    
    Email: inputEmail ,
     PassWord:inputPassword

    
   }
   console.log(user);
    
})
