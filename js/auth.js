// registerForm
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit" , (e) => {
        e.preventDefault();

        const user = {
            name : document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
        };

        localStorage.setItem("user",JSON.stringify(user));
        window.location.href="./login.html";

    });
    
}

// loginForm
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e)=> {

        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const user = JSON.parse(localStorage.getItem("user"));

        if (user && user.email === email && user.password === password) {
            window.location.href = "index.html";
        } else {
            alert ("Identifiants incorrects")
        }
    });
    
}