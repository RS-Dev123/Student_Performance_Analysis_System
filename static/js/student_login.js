const passwordInput =
document.getElementById("password");

const showPasswordButton =
document.getElementById("showPasswordButton");

const loginButton =
document.getElementById("loginButton");

const backButton =
document.getElementById("backButton");

const errorMessage =
document.getElementById("errorMessage");

showPasswordButton.addEventListener("click", function(){

    if(passwordInput.type === "password"){

        passwordInput.type = "text";

        showPasswordButton.innerText = "Hide";
    }
    else{

        passwordInput.type = "password";

        showPasswordButton.innerText = "Show";
    }
});

loginButton.addEventListener("click", async function(){

    const enrollmentNumber =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    const password =
    document.getElementById(
    "password"
    ).value;

    if(
        enrollmentNumber === "" ||
        password === ""
    ){

        errorMessage.innerText =
        "Please fill all fields";

        return;
    }

    const response =
    await fetch(
        "/student-login-check",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                enrollmentNumber:
                enrollmentNumber,

                password:
                password

            })
        }
    );

    const result =
    await response.json();

    if(result.success){

        window.location.href =
        "/student-dashboard";
    }
    else{

        errorMessage.innerText =
        result.message;
    }

});

backButton.addEventListener("click", function(){

    window.location.href =
    "/";

});