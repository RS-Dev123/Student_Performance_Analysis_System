const teacherPassword =
document.getElementById("teacherPassword");

const showPasswordButton =
document.getElementById("showPasswordButton");

const loginButton =
document.getElementById("loginButton");

const backButton =
document.getElementById("backButton");

const errorMessage =
document.getElementById("errorMessage");

showPasswordButton.addEventListener("click", function(){

    if(teacherPassword.type === "password"){

        teacherPassword.type = "text";

        showPasswordButton.innerText = "Hide";
    }
    else{

        teacherPassword.type = "password";

        showPasswordButton.innerText = "Show";
    }
});

loginButton.addEventListener("click", async function(){

    const email =
    document.getElementById("teacherEmail").value;

    const password =
    teacherPassword.value;

    if(email === "" || password === ""){

        errorMessage.innerText =
        "Please fill all fields";

        return;
    }

    const response =
    await fetch(
        "/teacher-login-check",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                email:email,
                password:password

            })
        }
    );

    const result =
    await response.json();

    if(result.success){

        window.location.href =
        "/teacher-dashboard";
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