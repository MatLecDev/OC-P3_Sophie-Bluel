const form = document.getElementById("login");
const input_email = document.getElementById("email");
const input_password = document.getElementById("password");
const error_message = document.getElementById("error_message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    try{
        fetch("http://localhost:5678/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({                 
                email: input_email.value,
                password: input_password.value
            })
        }).then(response => {
            if (!response.ok) {
                error_message.innerHTML = "L'identifiant et le mot de passe sont invalides";
                throw new Error("Identifiants invalides");
            }
            return response.json();
        })
        .then(data => {
            localStorage.setItem("token", data.token);

            window.location.href = "http://127.0.0.1:5500/FrontEnd/index.html";
        });
    }
    catch(error){
        console.log("error");
    }
})